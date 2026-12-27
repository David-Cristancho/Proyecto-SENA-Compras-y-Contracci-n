namespace ComprasContratacion.Api.Infrastructure;

public interface IAzureSqlHealthCheck
{
    Task CheckAsync(CancellationToken cancellationToken);
}
