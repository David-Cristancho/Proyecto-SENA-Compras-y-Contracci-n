using Microsoft.AspNetCore.Identity;
using Microsoft.Data.SqlClient;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace ComprasContratacion.Api.Features.Auth;

public sealed class AuthService(IConfiguration configuration) : IAuthService
{
    private const string Query = """
        SELECT
            u.Id,
            u.Documento,
            u.Nombre,
            u.Correo,
            u.PasswordHash,
            r.Nombre AS Rol,
            u.Activo
        FROM dbo.Usuarios AS u
        INNER JOIN dbo.Roles AS r ON r.Id = u.RolId
        WHERE u.Correo = @Email;
        """;

    public async Task<LoginResponse?> LoginAsync(
        LoginRequest request,
        CancellationToken cancellationToken)
    {
        var connectionString = configuration.GetConnectionString("AzureSql");
        if (string.IsNullOrWhiteSpace(connectionString))
        {
            throw new InvalidOperationException(
                "La cadena ConnectionStrings:AzureSql no está configurada.");
        }

        await using var connection = new SqlConnection(connectionString);
        await connection.OpenAsync(cancellationToken);
        await using var command = new SqlCommand(Query, connection);
        command.Parameters.Add(new SqlParameter("@Email", System.Data.SqlDbType.NVarChar, 150)
        {
            Value = request.Email.Trim()
        });

        await using var reader = await command.ExecuteReaderAsync(cancellationToken);
        if (!await reader.ReadAsync(cancellationToken))
        {
            return null;
        }

        var account = new UserAccount
        {
            Id = reader.GetInt32(0),
            Document = reader.GetString(1),
            Name = reader.GetString(2),
            Email = reader.GetString(3),
            PasswordHash = reader.GetString(4),
            Role = reader.GetString(5),
            Active = reader.GetBoolean(6)
        };

        if (!account.Active)
        {
            return null;
        }

        var passwordHasher = new PasswordHasher<UserAccount>();
        var passwordResult = passwordHasher.VerifyHashedPassword(
            account,
            account.PasswordHash,
            request.Password);

        if (passwordResult == PasswordVerificationResult.Failed)
        {
            return null;
        }

        var jwtKey = configuration["Jwt:Key"];
        var jwtIssuer = configuration["Jwt:Issuer"];
        var jwtAudience = configuration["Jwt:Audience"];
        var expirationMinutes = int.TryParse(
            configuration["Jwt:ExpirationMinutes"],
            out var configuredMinutes)
            ? configuredMinutes
            : 60;

        if (string.IsNullOrWhiteSpace(jwtKey))
        {
            throw new InvalidOperationException(
                "La clave Jwt:Key no está configurada.");
        }

        var expiresAt = DateTime.UtcNow.AddMinutes(expirationMinutes);
        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, account.Id.ToString()),
            new Claim(JwtRegisteredClaimNames.Email, account.Email),
            new Claim(ClaimTypes.NameIdentifier, account.Id.ToString()),
            new Claim(ClaimTypes.Name, account.Name),
            new Claim(ClaimTypes.Role, account.Role)
        };

        var signingKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey));
        var credentials = new SigningCredentials(
            signingKey,
            SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            issuer: jwtIssuer,
            audience: jwtAudience,
            claims: claims,
            notBefore: DateTime.UtcNow,
            expires: expiresAt,
            signingCredentials: credentials);

        var accessToken = new JwtSecurityTokenHandler().WriteToken(token);
        return new LoginResponse(
            accessToken,
            expiresAt,
            new AuthenticatedUser(account.Id, account.Name, account.Email, account.Role));
    }
}
