using System.ComponentModel.DataAnnotations;

namespace CareSaathi.API.DTOs.UserManagement;

public class UpdateUserStatusDto
{
    [Required]
    public bool? Active { get; set; }
}