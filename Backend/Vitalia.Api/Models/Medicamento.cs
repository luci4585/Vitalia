using System.Text.Json.Serialization;

namespace Vitalia.Api.Models;

// Medicamento que la persona usa o usó. Es un registro informativo, no una receta. Tabla "Medicamentos".
public class Medicamento
{
    public int Id { get; set; }

    public int UsuarioId { get; set; }

    [JsonIgnore]
    public Usuario? Usuario { get; set; }

    public string Nombre { get; set; } = string.Empty;

    public string? Presentacion { get; set; }

    public string? Dosis { get; set; }

    public string? Frecuencia { get; set; }

    public DateTime FechaInicio { get; set; }

    public DateTime? FechaFin { get; set; }

    public string? Profesional { get; set; }

    public string? Observaciones { get; set; }

    // true = medicamento actual; false = anterior.
    public bool EsActual { get; set; }
}
