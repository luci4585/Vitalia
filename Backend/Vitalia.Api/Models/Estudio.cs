using System.Text.Json.Serialization;

namespace Vitalia.Api.Models;

// Estudio o análisis médico realizado por la persona. Tabla "Estudios".
public class Estudio
{
    public int Id { get; set; }

    public int UsuarioId { get; set; }

    [JsonIgnore]
    public Usuario? Usuario { get; set; }

    public string Nombre { get; set; } = string.Empty;

    public string Tipo { get; set; } = string.Empty;

    public DateTime Fecha { get; set; }

    public string? Profesional { get; set; }

    public string? Resultado { get; set; }

    public string? Observaciones { get; set; }
}
