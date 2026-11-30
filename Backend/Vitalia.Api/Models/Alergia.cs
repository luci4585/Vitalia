using System.Text.Json.Serialization;

namespace Vitalia.Api.Models;

// Alergia conocida por la persona. Tabla "Alergias".
public class Alergia
{
    public int Id { get; set; }

    public int UsuarioId { get; set; }

    [JsonIgnore]
    public Usuario? Usuario { get; set; }

    public string Sustancia { get; set; } = string.Empty;

    public string Tipo { get; set; } = string.Empty;

    public string? Reaccion { get; set; }

    public string? Observaciones { get; set; }

    public DateTime FechaRegistro { get; set; }
}
