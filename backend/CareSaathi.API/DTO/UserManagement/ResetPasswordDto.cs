using System.ComponentModel.DataAnnotations;

namespace CareSaathi.API.DTOs.UserManagement;

public class ResetPasswordDto
{
    [Required]
    [MinLength(8)]
    [MaxLength(128)]
    public string NewPassword { get; set; } = string.Empty;
}