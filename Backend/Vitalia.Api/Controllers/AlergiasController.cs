using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Vitalia.Api.Data;
using Vitalia.Api.Dtos;
using Vitalia.Api.Models;

namespace Vitalia.Api.Controllers;

// Ruta base: /api/Alergias. Alergias conocidas por el propietario.
[ApiController]
[Route("api/[controller]")]
public class AlergiasController : ControllerBase
{
    private readonly VitaliaDbContext _db;
    private readonly Propietario _propietario;

    public AlergiasController(VitaliaDbContext db, Propietario propietario)
    {
        _db = db;
        _propietario = propietario;
    }

    // GET: /api/Alergias
    [HttpGet]
    public async Task<ActionResult<List<Alergia>>> ObtenerTodas()
    {
        return await _db.Alergias
            .Where(a => a.UsuarioId == _propietario.UsuarioId)
            .OrderBy(a => a.Sustancia)
            .ToListAsync();
    }

    // GET: /api/Alergias/1
    [HttpGet("{id}")]
    public async Task<ActionResult<Alergia>> ObtenerPorId(int id)
    {
        var alergia = await _db.Alergias
            .FirstOrDefaultAsync(a => a.Id == id && a.UsuarioId == _propietario.UsuarioId);
        if (alergia == null)
        {
            return NotFound();
        }
        return alergia;
    }

    // POST: /api/Alergias
    [HttpPost]
    public async Task<ActionResult<Alergia>> Crear(AlergiaDto datos)
    {
        var nueva = new Alergia
        {
            UsuarioId = _propietario.UsuarioId,
            Sustancia = datos.Sustancia,
            Tipo = datos.Tipo,
            Reaccion = datos.Reaccion,
            Observaciones = datos.Observaciones,
            FechaRegistro = datos.FechaRegistro
        };

        _db.Alergias.Add(nueva);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(ObtenerPorId), new { id = nueva.Id }, nueva);
    }

    // PUT: /api/Alergias/1
    [HttpPut("{id}")]
    public async Task<IActionResult> Actualizar(int id, AlergiaDto datos)
    {
        var alergia = await _db.Alergias
            .FirstOrDefaultAsync(a => a.Id == id && a.UsuarioId == _propietario.UsuarioId);
        if (alergia == null)
        {
            return NotFound();
        }

        alergia.Sustancia = datos.Sustancia;
        alergia.Tipo = datos.Tipo;
        alergia.Reaccion = datos.Reaccion;
        alergia.Observaciones = datos.Observaciones;
        alergia.FechaRegistro = datos.FechaRegistro;

        await _db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE: /api/Alergias/1
    [HttpDelete("{id}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        var alergia = await _db.Alergias
            .FirstOrDefaultAsync(a => a.Id == id && a.UsuarioId == _propietario.UsuarioId);
        if (alergia == null)
        {
            return NotFound();
        }

        _db.Alergias.Remove(alergia);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
