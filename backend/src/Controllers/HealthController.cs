using ComprasContratacion.Api.Infrastructure;
using Microsoft.AspNetCore.Mvc;

namespace ComprasContratacion.Api.Controllers;

[ApiController]
[Route("api/health")]
public sealed class HealthController(
    IAzureSqlHealthCheck databaseHealthCheck,
    ILogger<HealthController> logger) : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new
        {
            status = "ok",
            service = "compras-contratacion-api"
        });
    }

    [HttpGet("database")]
    public async Task<IActionResult> GetDatabase(CancellationToken cancellationToken)
    {
        try
        {
            await databaseHealthCheck.CheckAsync(cancellationToken);
            return Ok(new
            {
                status = "ok",
                database = "connected"
            });
        }
        catch (Exception exception)
        {
            logger.LogError(exception, "No se pudo verificar la conexión con Azure SQL.");
            return StatusCode(StatusCodes.Status503ServiceUnavailable, new
            {
                status = "error",
                database = "unavailable",
                message = "No fue posible conectarse a Azure SQL. Revisa la configuración y el acceso de red."
            });
        }
    }
}
