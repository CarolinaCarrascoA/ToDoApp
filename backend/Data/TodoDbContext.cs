using Microsoft.EntityFrameworkCore;
using TodoApp.Backend.Models;

namespace TodoApp.Backend.Data
{
    public class TodoDbContext : DbContext
    {
        public TodoDbContext(DbContextOptions<TodoDbContext> options) : base(options)
        {
        }

        public DbSet<TodoTask> Tasks { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<TodoTask>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Title).IsRequired().HasMaxLength(200);
                entity.Property(e => e.Description).HasMaxLength(1000);
                entity.Property(e => e.CreatedAt).IsRequired();
            });

            // Seed data para pruebas
            modelBuilder.Entity<TodoTask>().HasData(
                new TodoTask 
                { 
                    Id = 1, 
                    Title = "Aprender Angular", 
                    Description = "Completar tutorial de Angular básico",
                    IsCompleted = false,
                    CreatedAt = DateTime.UtcNow
                },
                new TodoTask 
                { 
                    Id = 2, 
                    Title = "Configurar .NET Core API", 
                    Description = "Crear API RESTful con Entity Framework",
                    IsCompleted = true,
                    CreatedAt = DateTime.UtcNow.AddDays(-1),
                    CompletedAt = DateTime.UtcNow
                }
            );
        }
    }
}