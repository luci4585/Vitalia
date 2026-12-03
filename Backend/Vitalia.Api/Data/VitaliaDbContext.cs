using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using Vitalia.Api.Models;

namespace Vitalia.Api.Data;

// Puerta de entrada a la base de datos. Cada DbSet se convierte en una tabla.
public class VitaliaDbContext : DbContext
{
    // Esquema de PostgreSQL propio de Vitalia (compartido con otros proyectos en la misma base).
    public const string Esquema = "vitalia";

    public VitaliaDbContext(DbContextOptions<VitaliaDbContext> options) : base(options)
    {
    }

    public DbSet<Usuario> Usuarios => Set<Usuario>();
    public DbSet<Consulta> Consultas => Set<Consulta>();
    public DbSet<RegistroSalud> RegistrosSalud => Set<RegistroSalud>();
    public DbSet<Antecedente> Antecedentes => Set<Antecedente>();
    public DbSet<Alergia> Alergias => Set<Alergia>();
    public DbSet<Medicamento> Medicamentos => Set<Medicamento>();
    public DbSet<Estudio> Estudios => Set<Estudio>();
    public DbSet<Vacuna> Vacunas => Set<Vacuna>();

    // Configuración de tablas y relaciones.
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Todas las tablas de Vitalia se crean dentro de su propio esquema.
        modelBuilder.HasDefaultSchema(Esquema);

        // Fechas sin zona horaria (como datetime(6) en el esquema anterior de MySQL).
        // Se guardan con Kind = Unspecified para que Npgsql no rechace fechas locales o UTC.
        var fechaSinZona = new ValueConverter<DateTime, DateTime>(
            v => DateTime.SpecifyKind(v, DateTimeKind.Unspecified), v => v);
        var fechaSinZonaNullable = new ValueConverter<DateTime?, DateTime?>(
            v => v.HasValue ? DateTime.SpecifyKind(v.Value, DateTimeKind.Unspecified) : v, v => v);

        foreach (var propiedad in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetProperties()))
        {
            if (propiedad.ClrType == typeof(DateTime))
            {
                propiedad.SetValueConverter(fechaSinZona);
                propiedad.SetColumnType("timestamp without time zone");
            }
            else if (propiedad.ClrType == typeof(DateTime?))
            {
                propiedad.SetValueConverter(fechaSinZonaNullable);
                propiedad.SetColumnType("timestamp without time zone");
            }
        }

        // El email no puede repetirse.
        modelBuilder.Entity<Usuario>()
            .HasIndex(u => u.Email)
            .IsUnique();

        // Peso con hasta 5 dígitos en total y 2 decimales (ej: 62.50).
        modelBuilder.Entity<RegistroSalud>()
            .Property(r => r.PesoKg)
            .HasPrecision(5, 2);

        // Cada registro pertenece a un único usuario (el propietario).
        // Si se borra el usuario, se borran sus registros.
        modelBuilder.Entity<Consulta>()
            .HasOne(c => c.Usuario)
            .WithMany()
            .HasForeignKey(c => c.UsuarioId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<RegistroSalud>()
            .HasOne(r => r.Usuario)
            .WithMany()
            .HasForeignKey(r => r.UsuarioId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Antecedente>()
            .HasOne(a => a.Usuario)
            .WithMany()
            .HasForeignKey(a => a.UsuarioId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Alergia>()
            .HasOne(a => a.Usuario)
            .WithMany()
            .HasForeignKey(a => a.UsuarioId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Medicamento>()
            .HasOne(m => m.Usuario)
            .WithMany()
            .HasForeignKey(m => m.UsuarioId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Estudio>()
            .HasOne(e => e.Usuario)
            .WithMany()
            .HasForeignKey(e => e.UsuarioId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Vacuna>()
            .HasOne(v => v.Usuario)
            .WithMany()
            .HasForeignKey(v => v.UsuarioId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
