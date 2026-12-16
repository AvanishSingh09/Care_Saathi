using System.ComponentModel.DataAnnotations;

namespace CareSaathi.API.Models;

public class State
{
    public int Id { get; set; }

    public int CountryId { get; set; }

    [Required]
    [MaxLength(3)]
    public string Code { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    public bool Active { get; set; } = true;

    public DateTime CreatedDate { get; set; }

    public DateTime ModifiedDate { get; set; }

    public Country Country { get; set; } = null!;
}