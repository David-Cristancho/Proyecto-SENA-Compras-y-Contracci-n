namespace ComprasContratacion.Api.Features.Requisitions;

public interface IRequisitionService
{
    Task<IReadOnlyList<RequisitionSummary>> GetAllAsync(CancellationToken cancellationToken);
}
