using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

using CareSaathi.API.Data;
using CareSaathi.API.Models;
using CareSaathi.API.Constants;
using CareSaathi.API.DTOs.UserManagement;

namespace CareSaathi.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Policy = "SuperAdminOnly")]
public class UserController : ControllerBase
{
    private readonly AppDbContext _context;

    private readonly IPasswordHasher<User> _hasher;

    public UserController(
        AppDbContext context,
        IPasswordHasher<User> hasher)
    {
        _context = context;
        _hasher = hasher;
    }

      private static UserResponseDto ToResponse(User user)
        {
            return new UserResponseDto
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email,
                Role = user.Role,
                Active = user.Active,
                CreatedDate = user.CreatedDate,
                ModifiedDate = user.ModifiedDate
            };
        }
        private static bool IsValidRole(string role)
        {
            return role == UserRole.Admin ||
                role == UserRole.SuperAdmin;
        }
        private bool IsCurrentUser(int id)
        {
            return User.FindFirst("sub")?.Value
                == id.ToString();
        }



        [HttpGet]
        public async Task<IActionResult> GetUsers()
        {
            var users = await _context.Users
                .AsNoTracking()
                .OrderByDescending(u => u.Id)
                .Select(u => new UserResponseDto
                {
                    Id = u.Id,
                    Name = u.Name,
                    Email = u.Email,
                    Role = u.Role,
                    Active = u.Active,
                    CreatedDate = u.CreatedDate,
                    ModifiedDate = u.ModifiedDate
                })
                .ToListAsync();

            return Ok(users);
        }
          
          
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetUserById(int id)
        {
            var user = await _context.Users
                .AsNoTracking()
                .Where(u => u.Id == id)
                .Select(u => new UserResponseDto
                {
                    Id = u.Id,
                    Name = u.Name,
                    Email = u.Email,
                    Role = u.Role,
                    Active = u.Active,
                    CreatedDate = u.CreatedDate,
                    ModifiedDate = u.ModifiedDate
                })
                .FirstOrDefaultAsync();

            if (user == null)
            {
                return NotFound(new
                {
                    message = "User not found."
                });
            }

            return Ok(user);
        }

        
        [HttpPost]
        public async Task<IActionResult> CreateUser(
            [FromBody] CreateUserDto dto)
        {
            // Normalize input
            var name = dto.Name.Trim();
            var email = dto.Email.Trim().ToLowerInvariant();

            // Validate role
            if (!IsValidRole(dto.Role))
            {
                return BadRequest(new
                {
                    message = "Invalid user role."
                });
            }

            // Check duplicate email
            bool duplicate = await _context.Users
                .AnyAsync(u => u.Email == email);

            if (duplicate)
            {
                return Conflict(new
                {
                    message = "Email already exists."
                });
            }

            // Create user object
            var user = new User
            {
                Name = name,
                Email = email,
                Role = dto.Role,
                Active = dto.Active,
                CreatedDate = DateTime.UtcNow,
                ModifiedDate = DateTime.UtcNow
            };

            // Hash password
            user.PasswordHash = _hasher.HashPassword(
                user,
                dto.Password
            );

            // Insert user
            _context.Users.Add(user);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetUserById),
                new { id = user.Id },
                ToResponse(user)
            );
        }


        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateUser(
            int id,
            [FromBody] UpdateUserDto dto)
        {
            var user = await _context.Users.FindAsync(id);

            if (user == null)
            {
                return NotFound(new
                {
                    message = "User not found."
                });
            }

            if (!IsValidRole(dto.Role))
            {
                return BadRequest(new
                {
                    message = "Invalid user role."
                });
            }

            // Prevent self-demotion
            if (IsCurrentUser(id) &&
                user.Role != dto.Role)
            {
                return BadRequest(new
                {
                    message = "You cannot change your own role."
                });
            }

            // Protect last active SuperAdmin
            if (user.Active &&
                user.Role == UserRole.SuperAdmin &&
                dto.Role != UserRole.SuperAdmin)
            {
                bool anotherSuperAdmin =
                    await _context.Users.AnyAsync(u =>
                        u.Id != id &&
                        u.Active &&
                        u.Role == UserRole.SuperAdmin
                    );

                if (!anotherSuperAdmin)
                {
                    return BadRequest(new
                    {
                        message = "At least one active SuperAdmin is required."
                    });
                }
            }

            var email = dto.Email.Trim().ToLowerInvariant();

            // Check duplicate email excluding current user
            bool duplicate = await _context.Users.AnyAsync(u =>
                u.Id != id &&
                u.Email == email
            );

            if (duplicate)
            {
                return Conflict(new
                {
                    message = "Email already exists."
                });
            }

            user.Name = dto.Name.Trim();
            user.Email = email;
            user.Role = dto.Role;
            user.ModifiedDate = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return Ok(ToResponse(user));
        }
}