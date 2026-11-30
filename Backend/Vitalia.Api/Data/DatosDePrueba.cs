using Vitalia.Api.Models;

namespace Vitalia.Api.Data;

// Carga datos ficticios para probar la API. Solo se usa en modo Development.
// Los datos son inventados: no contienen información médica real.
public static class DatosDePrueba
{
    public static void Cargar(VitaliaDbContext db)
    {
        // Si ya hay usuarios, no volvemos a cargar nada.
        if (db.Usuarios.Any())
        {
            return;
        }

        var persona = new Usuario
        {
            Nombre = "Ana",
            Apellido = "Gómez",
            Email = "ana@ejemplo.com",
            Telefono = "1111-1111",
            FechaNacimiento = new DateTime(1990, 5, 14),
            Sexo = null,
            GrupoSanguineo = null,
            InformacionAdicional = null
        };
        db.Usuarios.Add(persona);
        db.SaveChanges(); // Al guardar, la base asigna el Id al usuario.

        db.Consultas.Add(new Consulta
        {
            UsuarioId = persona.Id,
            FechaHora = new DateTime(2026, 12, 1, 10, 0, 0),
            Motivo = "Control general",
            Especialidad = "Clínica general",
            Observaciones = "Dato de prueba"
        });

        db.RegistrosSalud.Add(new RegistroSalud
        {
            UsuarioId = persona.Id,
            Fecha = new DateTime(2026, 11, 10),
            PesoKg = 62.5m,
            FrecuenciaCardiaca = 72,
            Notas = "Dato de prueba"
        });

        db.SaveChanges();
    }
}
