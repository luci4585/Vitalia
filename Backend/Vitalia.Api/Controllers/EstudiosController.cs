using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Vitalia.Api.Data;
using Vitalia.Api.Dtos;
using Vitalia.Api.Models;

namespace Vitalia.Api.Controllers;

// Ruta base: /api/Estudios. Estudios y análisis del propietario.
[ApiController]
[Route("api/[controller]")]
public class EstudiosController : ControllerBase
{
    private readonly VitaliaDbContext _db;
    private readonly Propietario _propietario;

    public EstudiosController(VitaliaDbContext db, Propietario propietario)
    {
        _db = db;
        _propietario = propietario;
    }

    // GET: /api/Estudios
    [HttpGet]
    public async Task<ActionResult<List<Estudio>>> ObtenerTodos()
    {
        return await _db.Estudios
            .Where(e => e.UsuarioId == _propietario.UsuarioId)
            .OrderByDescending(e => e.Fecha)
            .ToListAsync();
    }

    // GET: /api/Estudios/1
    [HttpGet("{id}")]
    public async Task<ActionResult<Estudio>> ObtenerPorId(int id)
    {
        var estudio = await _db.Estudios
            .FirstOrDefaultAsync(e => e.Id == id && e.UsuarioId == _propietario.UsuarioId);
        if (estudio == null)
        {
            return NotFound();
        }
        return estudio;
    }

    // POST: /api/Estudios
    [HttpPost]
    public async Task<ActionResult<Estudio>> Crear(EstudioDto datos)
    {
        var nuevo = new Estudio
        {
            UsuarioId = _propietario.UsuarioId,
            Nombre = datos.Nombre,
            Tipo = datos.Tipo,
            Fecha = datos.Fecha,
            Profesional = datos.Profesional,
            Resultado = datos.Resultado,
            Observaciones = datos.Observaciones
        };

        _db.Estudios.Add(nuevo);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(ObtenerPorId), new { id = nuevo.Id }, nuevo);
    }

    // PUT: /api/Estudios/1
    [HttpPut("{id}")]
    public async Task<IActionResult> Actualizar(int id, EstudioDto datos)
    {
        var estudio = await _db.Estudios
            .FirstOrDefaultAsync(e => e.Id == id && e.UsuarioId == _propietario.UsuarioId);
        if (estudio == null)
        {
            return NotFound();
        }

        estudio.Nombre = datos.Nombre;
        estudio.Tipo = datos.Tipo;
        estudio.Fecha = datos.Fecha;
        estudio.Profesional = datos.Profesional;
        estudio.Resultado = datos.Resultado;
        estudio.Observaciones = datos.Observaciones;

        await _db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE: /api/Estudios/1
    [HttpDelete("{id}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        var estudio = await _db.Estudios
            .FirstOrDefaultAsync(e => e.Id == id && e.UsuarioId == _propietario.UsuarioId);
        if (estudio == null)
        {
            return NotFound();
        }

        _db.Estudios.Remove(estudio);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
