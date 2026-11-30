using System.Text.Json.Serialization;

namespace Vitalia.Api.Models;

// Vacuna recibida por la persona. Registro informativo, sin calendario. Tabla "Vacunas".
public class Vacuna
{
    public int Id { get; set; }

    public int UsuarioId { get; set; }

    [JsonIgnore]
    public Usuario? Usuario { get; set; }

    public string Nombre { get; set; } = string.Empty;

    public DateTime FechaAplicacion { get; set; }

    public int? Dosis { get; set; }

    public string? Observaciones { get; set; }
}
