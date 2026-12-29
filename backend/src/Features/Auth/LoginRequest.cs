using System.ComponentModel.DataAnnotations;

namespace ComprasContratacion.Api.Features.Auth;

public sealed class LoginRequest
{
    [Required]
    [EmailAddress]
    [MaxLength(150)]
    public string Email { get; init; } = string.Empty;

    [Required]
    [MinLength(8)]
    [MaxLength(256)]
    public string Password { get; init; } = string.Empty;
}
