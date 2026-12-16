using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;

using CareSaathi.API.Data;
using CareSaathi.API.Models;
using CareSaathi.API.DTOs.StateMaster;

namespace CareSaathi.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class StateController : ControllerBase
{
    private readonly AppDbContext _context;

    public StateController(AppDbContext context)
    {
        _context = context;
    }


    // GET ALL STATES
    [HttpGet]
    public async Task<IActionResult> GetStates()
    {
        var states = await _context.States
            .AsNoTracking()
            .Select(s => new
            {
                s.Id,
                s.CountryId,
                CountryName = s.Country.Name,
                s.Code,
                s.Name,
                s.Active,
                s.CreatedDate,
                s.ModifiedDate
            })
            .ToListAsync();

        return Ok(states);
    }


    // GET STATE BY ID
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetStateById(int id)
    {
        var state = await _context.States
            .AsNoTracking()
            .Where(s => s.Id == id)
            .Select(s => new
            {
                s.Id,
                s.CountryId,
                CountryName = s.Country.Name,
                s.Code,
                s.Name,
                s.Active,
                s.CreatedDate,
                s.ModifiedDate
            })
            .FirstOrDefaultAsync();

        if (state == null)
        {
            return NotFound(new
            {
                message = "State not found."
            });
        }

        return Ok(state);
    }


    // ADD STATE
    [HttpPost]
    [Authorize(Roles = "Admin,SuperAdmin")]
    public async Task<IActionResult> AddState(
        [FromBody] StateDto dto)
    {
        var country = await _context.Countries
            .FindAsync(dto.CountryId);

        if (country == null || !country.Active)
        {
            return BadRequest(new
            {
                message = "Select a valid active country."
            });
        }

        string code = dto.Code.Trim().ToUpperInvariant();
        string name = dto.Name.Trim().ToUpperInvariant();

        bool duplicate = await _context.States.AnyAsync(s =>
            s.CountryId == dto.CountryId &&
            (s.Code == code || s.Name == name)
        );

        if (duplicate)
        {
            return Conflict(new
            {
                message = "State code or name already exists."
            });
        }

        var state = new State
        {
            CountryId = dto.CountryId,
            Code = code,
            Name = name,
            Active = dto.Active,
            CreatedDate = DateTime.UtcNow,
            ModifiedDate = DateTime.UtcNow
        };

        _context.States.Add(state);

        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetStateById),
            new { id = state.Id },
            new
            {
                state.Id,
                state.CountryId,
                CountryName = country.Name,
                state.Code,
                state.Name,
                state.Active,
                state.CreatedDate,
                state.ModifiedDate
            }
        );
    }


    // UPDATE STATE
    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin,SuperAdmin")]
    public async Task<IActionResult> UpdateState(
        int id,
        [FromBody] StateDto dto)
    {
        var state = await _context.States.FindAsync(id);

        if (state == null)
        {
            return NotFound(new
            {
                message = "State not found."
            });
        }

        var country = await _context.Countries
            .FindAsync(dto.CountryId);

        if (country == null || !country.Active)
        {
            return BadRequest(new
            {
                message = "Select a valid active country."
            });
        }

        string code = dto.Code.Trim().ToUpperInvariant();
        string name = dto.Name.Trim().ToUpperInvariant();

        bool duplicate = await _context.States.AnyAsync(s =>
            s.Id != id &&
            s.CountryId == dto.CountryId &&
            (s.Code == code || s.Name == name)
        );

        if (duplicate)
        {
            return Conflict(new
            {
                message = "State code or name already exists."
            });
        }

        state.CountryId = dto.CountryId;
        state.Code = code;
        state.Name = name;
        state.Active = dto.Active;
        state.ModifiedDate = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return Ok(new
        {
            state.Id,
            state.CountryId,
            CountryName = country.Name,
            state.Code,
            state.Name,
            state.Active,
            state.CreatedDate,
            state.ModifiedDate
        });
    }


    // DELETE STATE
    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin,SuperAdmin")]
    public async Task<IActionResult> DeleteState(int id)
    {
        var state = await _context.States.FindAsync(id);

        if (state == null)
        {
            return NotFound(new
            {
                message = "State not found."
            });
        }

        _context.States.Remove(state);

        await _context.SaveChangesAsync();

        return NoContent();
    }
}