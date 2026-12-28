namespace ComprasContratacion.Api.Features.Requisitions;

public sealed record RequisitionSummary(
    string Number,
    string Requester,
    string Area,
    DateTime CreatedAt,
    int ItemCount,
    string Status);
