using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Vitalia.Api.Data;
using Vitalia.Api.Dtos;
using Vitalia.Api.Models;

namespace Vitalia.Api.Controllers;

// Ruta base: /api/Vacunas. Vacunas recibidas por el propietario.
[ApiController]
[Route("api/[controller]")]
public class VacunasController : ControllerBase
{
    private readonly VitaliaDbContext _db;
    private readonly Propietario _propietario;

    public VacunasController(VitaliaDbContext db, Propietario propietario)
    {
        _db = db;
        _propietario = propietario;
    }

    // GET: /api/Vacunas
    [HttpGet]
    public async Task<ActionResult<List<Vacuna>>> ObtenerTodas()
    {
        return await _db.Vacunas
            .Where(v => v.UsuarioId == _propietario.UsuarioId)
            .OrderByDescending(v => v.FechaAplicacion)
            .ToListAsync();
    }

    // GET: /api/Vacunas/1
    [HttpGet("{id}")]
    public async Task<ActionResult<Vacuna>> ObtenerPorId(int id)
    {
        var vacuna = await _db.Vacunas
            .FirstOrDefaultAsync(v => v.Id == id && v.UsuarioId == _propietario.UsuarioId);
        if (vacuna == null)
        {
            return NotFound();
        }
        return vacuna;
    }

    // POST: /api/Vacunas
    [HttpPost]
    public async Task<ActionResult<Vacuna>> Crear(VacunaDto datos)
    {
        var nueva = new Vacuna
        {
            UsuarioId = _propietario.UsuarioId,
            Nombre = datos.Nombre,
            FechaAplicacion = datos.FechaAplicacion,
            Dosis = datos.Dosis,
            Observaciones = datos.Observaciones
        };

        _db.Vacunas.Add(nueva);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(ObtenerPorId), new { id = nueva.Id }, nueva);
    }

    // PUT: /api/Vacunas/1
    [HttpPut("{id}")]
    public async Task<IActionResult> Actualizar(int id, VacunaDto datos)
    {
        var vacuna = await _db.Vacunas
            .FirstOrDefaultAsync(v => v.Id == id && v.UsuarioId == _propietario.UsuarioId);
        if (vacuna == null)
        {
            return NotFound();
        }

        vacuna.Nombre = datos.Nombre;
        vacuna.FechaAplicacion = datos.FechaAplicacion;
        vacuna.Dosis = datos.Dosis;
        vacuna.Observaciones = datos.Observaciones;

        await _db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE: /api/Vacunas/1
    [HttpDelete("{id}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        var vacuna = await _db.Vacunas
            .FirstOrDefaultAsync(v => v.Id == id && v.UsuarioId == _propietario.UsuarioId);
        if (vacuna == null)
        {
            return NotFound();
        }

        _db.Vacunas.Remove(vacuna);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
