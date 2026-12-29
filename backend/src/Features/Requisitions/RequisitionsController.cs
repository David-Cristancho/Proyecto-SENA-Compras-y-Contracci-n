using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.AspNetCore.Authorization;

namespace ComprasContratacion.Api.Features.Requisitions;

[ApiController]
[Route("api/requisiciones")]
[Authorize]
public sealed class RequisitionsController(
    IRequisitionService requisitionService,
    ILogger<RequisitionsController> logger) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType<IReadOnlyList<RequisitionSummary>>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status503ServiceUnavailable)]
    public async Task<ActionResult<IReadOnlyList<RequisitionSummary>>> GetAll(
        CancellationToken cancellationToken)
    {
        try
        {
            var requisitions = await requisitionService.GetAllAsync(cancellationToken);
            return Ok(requisitions);
        }
        catch (Exception exception) when (
            exception is InvalidOperationException or SqlException or ArgumentException)
        {
            logger.LogError(exception, "No se pudieron consultar las requisiciones.");
            return Problem(
                statusCode: StatusCodes.Status503ServiceUnavailable,
                title: "No fue posible consultar las requisiciones.",
                detail: "Revisa la configuración y el acceso de la API a Azure SQL.");
        }
    }
}
