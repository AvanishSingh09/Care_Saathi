using System.ComponentModel.DataAnnotations;

public class CountryDto
{
    [Required]
    [MaxLength(3)]
    public string Code { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    public bool Active { get; set; } = true;
}