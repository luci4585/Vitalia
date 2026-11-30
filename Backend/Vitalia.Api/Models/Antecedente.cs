using System.Text.Json.Serialization;

namespace Vitalia.Api.Models;

// Antecedente o condición médica personal, o de un familiar. Tabla "Antecedentes".
public class Antecedente
{
    public int Id { get; set; }

    public int UsuarioId { get; set; }

    [JsonIgnore]
    public Usuario? Usuario { get; set; }

    public string Descripcion { get; set; } = string.Empty;

    public string Tipo { get; set; } = string.Empty;

    public DateTime? FechaDiagnostico { get; set; }

    // true cuando el antecedente corresponde a un familiar y no a la persona.
    public bool EsFamiliar { get; set; }

    public string? Observaciones { get; set; }
}
