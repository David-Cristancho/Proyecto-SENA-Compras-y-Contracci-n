using Microsoft.Data.SqlClient;

namespace ComprasContratacion.Api.Infrastructure;

public sealed class AzureSqlHealthCheck(IConfiguration configuration) : IAzureSqlHealthCheck
{
    public async Task CheckAsync(CancellationToken cancellationToken)
    {
        var connectionString = configuration.GetConnectionString("AzureSql");
        if (string.IsNullOrWhiteSpace(connectionString))
        {
            throw new InvalidOperationException(
                "La cadena ConnectionStrings:AzureSql no está configurada.");
        }

        await using var connection = new SqlConnection(connectionString);
        await connection.OpenAsync(cancellationToken);

        await using var command = new SqlCommand("SELECT 1", connection);
        await command.ExecuteScalarAsync(cancellationToken);
    }
}
