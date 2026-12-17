using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CareSaathi.API.Models;
using CareSaathi.API.Data;
using Microsoft.AspNetCore.Authorization;
namespace CareSaathi.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Policy = "AdminAccess")]
public class CountryController : ControllerBase
{
    private readonly AppDbContext _context;

    public CountryController(AppDbContext context)
    {
        _context = context;
    }

    // GET ALL COUNTRIES
    [HttpGet]
    public async Task<IActionResult> GetCountries()
    {
        var countries = await _context.Countries
            .AsNoTracking()
            .ToListAsync();

        return Ok(countries);
    }

    // GET COUNTRY BY ID
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetCountryById(int id)
    {
        var country = await _context.Countries.FindAsync(id);

        if (country == null)
            return NotFound(new { message = "Country not found" 
            });         
        return Ok(country);
    }

    // INSERT COUNTRY
    [HttpPost]
    public async Task<IActionResult> AddCountry(
        [FromBody] Country country)
    {
        if (string.IsNullOrWhiteSpace(country.Code) ||
            string.IsNullOrWhiteSpace(country.Name))
        {
            return BadRequest(new
            {
                message = "Code and Name are required."
            });
        }

        country.Code = country.Code.Trim().ToUpperInvariant();
        country.Name = country.Name.Trim().ToUpperInvariant();

        bool duplicate = await _context.Countries.AnyAsync(c =>
            c.Code == country.Code ||
            c.Name == country.Name
        );

        if (duplicate)
            return Conflict(new
            {
                message = "Country already exists."
            });

        country.Id = 0;
        country.CreatedDate = DateTime.UtcNow;
        country.ModifiedDate = DateTime.UtcNow;

        _context.Countries.Add(country);

        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetCountryById),
            new { id = country.Id },
            country
        );
    }

    // UPDATE COUNTRY
    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateCountry(
        int id,
        [FromBody] Country updatedCountry)
    {
        var country = await _context.Countries.FindAsync(id);

        if (country == null)
            return NotFound(new { message = "Country not found." });

        if (string.IsNullOrWhiteSpace(updatedCountry.Code) ||
            string.IsNullOrWhiteSpace(updatedCountry.Name))
        {
            return BadRequest(new
            {
                message = "Code and Name are required."
            });
        }

        string code = updatedCountry.Code.Trim().ToUpperInvariant();
        string name = updatedCountry.Name.Trim().ToUpperInvariant();

        bool duplicate = await _context.Countries.AnyAsync(c =>
            c.Id != id &&
            (c.Code == code || c.Name == name)
        );

        if (duplicate)
            return Conflict(new
            {
                message = "Country already exists."
            });

        country.Code = code;
        country.Name = name;
        country.Active = updatedCountry.Active;
        country.ModifiedDate = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return Ok(country);
    }

    // DELETE COUNTRY
    [HttpDelete("{id:int}")]
    [Authorize(Policy = "SuperAdminOnly")]
    public async Task<IActionResult> DeleteCountry(int id)
    {
        var country = await _context.Countries.FindAsync(id);

        if (country == null)
            return NotFound(new { message = "Country not found." });

        _context.Countries.Remove(country);

        await _context.SaveChangesAsync();

        return NoContent();
    }
}