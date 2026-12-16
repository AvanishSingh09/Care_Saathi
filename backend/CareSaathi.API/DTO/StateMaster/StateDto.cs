using System.ComponentModel.DataAnnotations;

namespace CareSaathi.API.DTOs.StateMaster;

public class StateDto
{
    [Range(1, int.MaxValue)]
    public int CountryId { get; set; }

    [Required]
    [MaxLength(3)]
    [RegularExpression(@"^[a-zA-Z]+$")]
    public string Code { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    [RegularExpression(@"^[a-zA-Z ]+$")]
    public string Name { get; set; } = string.Empty;

    public bool Active { get; set; } = true;
}