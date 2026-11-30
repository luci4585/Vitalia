namespace Vitalia.Api.Models;

// Perfil de la persona dueña del historial médico. Tabla "Usuarios".
// Es un único registro: Vitalia no administra varias personas.
public class Usuario
{
    public int Id { get; set; }

    public string Nombre { get; set; } = string.Empty;

    public string Apellido { get; set; } = string.Empty;

    public string Email { get; set; } = string.Empty;

    public string? Telefono { get; set; }

    public DateTime FechaNacimiento { get; set; }

    // Opcionales: la persona completa solo lo que desea registrar.
    public string? Sexo { get; set; }

    public string? GrupoSanguineo { get; set; }

    public string? InformacionAdicional { get; set; }
}
