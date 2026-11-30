using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Vitalia.Api.Data;
using Vitalia.Api.Dtos;
using Vitalia.Api.Models;

namespace Vitalia.Api.Controllers;

// Ruta base: /api/Usuarios. Solo expone el perfil del propietario (Mi perfil).
[ApiController]
[Route("api/[controller]")]
public class UsuariosController : ControllerBase
{
    private readonly VitaliaDbContext _db;
    private readonly Propietario _propietario;

    public UsuariosController(VitaliaDbContext db, Propietario propietario)
    {
        _db = db;
        _propietario = propietario;
    }

    // GET: /api/Usuarios/perfil
    [HttpGet("perfil")]
    public async Task<ActionResult<Usuario>> ObtenerPerfil()
    {
        var usuario = await _db.Usuarios.FindAsync(_propietario.UsuarioId);
        if (usuario == null)
        {
            return NotFound();
        }
        return usuario;
    }

    // PUT: /api/Usuarios/perfil
    [HttpPut("perfil")]
    public async Task<IActionResult> ActualizarPerfil(PerfilDto datos)
    {
        var usuario = await _db.Usuarios.FindAsync(_propietario.UsuarioId);
        if (usuario == null)
        {
            return NotFound();
        }

        // El email debe ser único: si otra cuenta lo usa, avisamos en lugar de fallar con un error interno.
        var emailEnUso = await _db.Usuarios.AnyAsync(u => u.Email == datos.Email && u.Id != usuario.Id);
        if (emailEnUso)
        {
            return Conflict("Ya existe otra cuenta con ese email.");
        }

        usuario.Nombre = datos.Nombre;
        usuario.Apellido = datos.Apellido;
        usuario.Email = datos.Email;
        usuario.Telefono = datos.Telefono;
        usuario.FechaNacimiento = datos.FechaNacimiento;
        usuario.Sexo = datos.Sexo;
        usuario.GrupoSanguineo = datos.GrupoSanguineo;
        usuario.InformacionAdicional = datos.InformacionAdicional;

        await _db.SaveChangesAsync();
        return NoContent();
    }
}
