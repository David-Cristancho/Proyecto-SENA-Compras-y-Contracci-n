using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

namespace ComprasContratacion.Api.Features.Auth;

[ApiController]
[Route("api/auth")]
public sealed class AuthController(
    IAuthService authService,
    ILogger<AuthController> logger) : ControllerBase
{
    [HttpPost("login")]
    [ProducesResponseType<LoginResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status503ServiceUnavailable)]
    public async Task<ActionResult<LoginResponse>> Login(
        [FromBody] LoginRequest request,
        CancellationToken cancellationToken)
    {
        try
        {
            var result = await authService.LoginAsync(request, cancellationToken);
            if (result is null)
            {
                return Unauthorized(new
                {
                    message = "Correo o contraseña incorrectos."
                });
            }

            return Ok(result);
        }
        catch (Exception exception) when (
            exception is InvalidOperationException or SqlException or ArgumentException)
        {
            logger.LogError(exception, "No se pudo completar el inicio de sesión.");
            return StatusCode(StatusCodes.Status503ServiceUnavailable, new
            {
                message = "El servicio de autenticación no está disponible."
            });
        }
    }
}
