using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using CareSaathi.API.Constants;
using CareSaathi.API.Data;
using CareSaathi.API.Models;
using CareSaathi.API.DTOs.Auth;
using CareSaathi.API.Services;

namespace CareSaathi.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;

    private readonly IPasswordHasher<User> _hasher;

    private readonly JwtService _jwtService;

    public AuthController(
        AppDbContext context,
        IPasswordHasher<User> hasher,
        JwtService jwtService)
    {
        _context = context;
        _hasher = hasher;
        _jwtService = jwtService;
    }

    [AllowAnonymous]
    [HttpPost("login")]
    public async Task<IActionResult> Login(
        [FromBody] LoginDto dto)
    {
        if (dto.Role != UserRole.Admin &&
        dto.Role != UserRole.SuperAdmin)
        {
            return BadRequest(new
            {
                message = "Invalid account type selected."
            });
        }


        var email = dto.Email.Trim().ToLowerInvariant();


        var user = await _context.Users
            .FirstOrDefaultAsync(u => u.Email == email);

        if (user == null || !user.Active)
         {
            return Unauthorized(new
            {
                message = "Invalid email or password."
            });
        }

        var result = _hasher.VerifyHashedPassword(
            user,
            user.PasswordHash,
            dto.Password
        );

        if (result == PasswordVerificationResult.Failed)
        {
            return Unauthorized(new
            {
                message = "Invalid email or password."
            });
        }

        if (result ==
            PasswordVerificationResult.SuccessRehashNeeded)
        {
            user.PasswordHash = _hasher.HashPassword(
                user,
                dto.Password
            );

            user.ModifiedDate = DateTime.UtcNow;

            await _context.SaveChangesAsync();
        }
         
          if (user.Role != dto.Role)
            {
                return Unauthorized(new
                {
                    message = "Invalid credentials or selected account type."
                });
            }


        var (token, expiresAt) =
            _jwtService.GenerateToken(user);

        return Ok(new LoginResponseDto
        {
            Id = user.Id,
            Name = user.Name,
            Email = user.Email,
            Role = user.Role,
            Token = token,
            ExpiresAt = expiresAt
        });
    }

    [Authorize]
    [HttpGet("me")]
    public IActionResult GetCurrentUser()
    {
        return Ok(new
        {
            id = User.FindFirst("sub")?.Value,
            name = User.FindFirst("name")?.Value,
            email = User.FindFirst("email")?.Value,
            role = User.FindFirst("role")?.Value
        });
    }
}