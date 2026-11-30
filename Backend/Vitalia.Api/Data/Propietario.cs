namespace Vitalia.Api.Data;

// Identifica a la persona dueña de todos los registros de esta instancia de Vitalia.
// Se toma de appsettings.json ("Propietario:UsuarioId") y se valida al iniciar.
// Es un mecanismo provisional: cuando exista Firebase Authentication, este valor
// se reemplazará por el usuario autenticado en cada petición.
public record Propietario(int UsuarioId);
