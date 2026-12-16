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
       public DbSet<State> States { get; set; } = null!;
        protected override void OnModelCreating(
            ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email)
                .IsUnique();

            modelBuilder.Entity<State>()
            .HasOne(s => s.Country)
            .WithMany()
            .HasForeignKey(s => s.CountryId)
            .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<State>()
                .HasIndex(s => new { s.CountryId, s.Code })
                .IsUnique();

            modelBuilder.Entity<State>()
                .HasIndex(s => new { s.CountryId, s.Name })
                .IsUnique();    
        }
    
}