using System.Text.Json.Serialization;

namespace Vitalia.Api.Models;

// Una consulta médica registrada por la persona (historial, no reservas). Tabla "Consultas".
// Antes se llamaba Turno; la tabla "Turnos" se renombró conservando sus datos.
public class Consulta
{
    public int Id { get; set; }

    // Clave foránea: dueño del registro (lo asigna el backend).
    public int UsuarioId { get; set; }

    [JsonIgnore]
    public Usuario? Usuario { get; set; }

    public DateTime FechaHora { get; set; }

    public string Motivo { get; set; } = string.Empty;

    public string? Profesional { get; set; }

    public string? Especialidad { get; set; }

    public string? Observaciones { get; set; }

    public string? Indicaciones { get; set; }

    // Columna heredada de Turnos. Se conserva para no perder datos existentes.
    // Las consultas nuevas quedan como "Registrada".
    public string Estado { get; set; } = "Registrada";
}
