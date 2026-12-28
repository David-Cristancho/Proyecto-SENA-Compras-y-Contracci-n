using Microsoft.Data.SqlClient;

namespace ComprasContratacion.Api.Features.Requisitions;

public sealed class RequisitionService(IConfiguration configuration) : IRequisitionService
{
    private const string Query = """
        SELECT
            r.Numero,
            u.Nombre AS Solicitante,
            r.Area,
            r.CreadoEl,
            COUNT(d.Id) AS CantidadItems,
            r.Estado
        FROM dbo.Requisiciones AS r
        INNER JOIN dbo.Usuarios AS u ON u.Id = r.SolicitanteId
        LEFT JOIN dbo.RequisicionDetalles AS d ON d.RequisicionId = r.Id
        GROUP BY r.Id, r.Numero, u.Nombre, r.Area, r.CreadoEl, r.Estado
        ORDER BY r.CreadoEl DESC, r.Id DESC;
        """;

    public async Task<IReadOnlyList<RequisitionSummary>> GetAllAsync(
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
        await using var reader = await command.ExecuteReaderAsync(cancellationToken);

        var requisitions = new List<RequisitionSummary>();
        while (await reader.ReadAsync(cancellationToken))
        {
            requisitions.Add(new RequisitionSummary(
                reader.GetString(0),
                reader.GetString(1),
                reader.GetString(2),
                reader.GetDateTime(3),
                reader.GetInt32(4),
                reader.GetString(5)));
        }

        return requisitions;
    }
}
