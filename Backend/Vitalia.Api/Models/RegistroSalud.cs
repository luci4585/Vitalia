using System.Text.Json.Serialization;

namespace Vitalia.Api.Models;

// Una medición personal (peso, frecuencia cardíaca, notas). Tabla "RegistrosSalud".
// En la interfaz se muestra como "Signos vitales".
public class RegistroSalud
{
    public int Id { get; set; }

    // Clave foránea: dueño del registro (lo asigna el backend).
    public int UsuarioId { get; set; }

    [JsonIgnore]
    public Usuario? Usuario { get; set; }

    public DateTime Fecha { get; set; }

    // Los valores son opcionales: la persona carga solo lo que mide.
    public decimal? PesoKg { get; set; }

    public int? FrecuenciaCardiaca { get; set; }

    public string? Notas { get; set; }
}
