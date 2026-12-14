using Microsoft.EntityFrameworkCore;
using CareSaathi.API.Models;

namespace CareSaathi.API.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(
        DbContextOptions<AppDbContext> options
    ) : base(options)
    {
    }

    public DbSet<Country> Countries { get; set; } = null!;

       public DbSet<User> Users { get; set; } = null!;
        protected override void OnModelCreating(
            ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email)
                .IsUnique();
        }
    
}