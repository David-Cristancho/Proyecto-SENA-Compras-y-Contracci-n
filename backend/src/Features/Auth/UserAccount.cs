namespace ComprasContratacion.Api.Features.Auth;

public sealed class UserAccount
{
    public int Id { get; init; }
    public string Document { get; init; } = string.Empty;
    public string Name { get; init; } = string.Empty;
    public string Email { get; init; } = string.Empty;
    public string PasswordHash { get; init; } = string.Empty;
    public string Role { get; init; } = string.Empty;
    public bool Active { get; init; }
}
