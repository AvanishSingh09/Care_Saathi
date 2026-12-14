using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using CareSaathi.API.Models;
using CareSaathi.API.Constants;

namespace CareSaathi.API.Data;

public static class AdminSeeder
{
    public static async Task SeedAsync(
        IServiceProvider services)
    {
        using var scope = services.CreateScope();

        var context = scope.ServiceProvider
            .GetRequiredService<AppDbContext>();

        var hasher = scope.ServiceProvider
            .GetRequiredService<IPasswordHasher<User>>();

        var configuration = scope.ServiceProvider
            .GetRequiredService<IConfiguration>();

        var email = configuration["Admin:Email"];
        var password = configuration["Admin:Password"];

      if (string.IsNullOrWhiteSpace(email) ||
    string.IsNullOrWhiteSpace(password))
{
    Console.WriteLine("Admin credentials are missing.");
    return;
}

        if (password.Length < 15)
        {
            throw new InvalidOperationException(
                "Admin password must contain at least 15 characters."
            );
        }

        email = email.Trim().ToLowerInvariant();

        bool exists = await context.Users
            .AnyAsync(u => u.Email == email);

        if (exists) return;

        var admin = new User
        {
            Name = "Administrator",
            Email = email,
            Role = UserRole.Admin,
            Active = true,
            CreatedDate = DateTime.UtcNow,
            ModifiedDate = DateTime.UtcNow
        };

        admin.PasswordHash = hasher.HashPassword(
            admin,
            password
        );

        context.Users.Add(admin);

        await context.SaveChangesAsync();
        Console.WriteLine("Admin created successfully.");
    }
}