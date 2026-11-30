using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Vitalia.Api.Data;
using Vitalia.Api.Dtos;
using Vitalia.Api.Models;

namespace Vitalia.Api.Controllers;

// Ruta base: /api/Consultas. Historial de consultas médicas del propietario.
[ApiController]
[Route("api/[controller]")]
public class ConsultasController : ControllerBase
{
    private readonly VitaliaDbContext _db;
    private readonly Propietario _propietario;

    public ConsultasController(VitaliaDbContext db, Propietario propietario)
    {
        _db = db;
        _propietario = propietario;
    }

    // GET: /api/Consultas
    [HttpGet]
    public async Task<ActionResult<List<Consulta>>> ObtenerTodas()
    {
        return await _db.Consultas
            .Where(c => c.UsuarioId == _propietario.UsuarioId)
            .OrderByDescending(c => c.FechaHora)
            .ToListAsync();
    }

    // GET: /api/Consultas/1
    [HttpGet("{id}")]
    public async Task<ActionResult<Consulta>> ObtenerPorId(int id)
    {
        var consulta = await _db.Consultas
            .FirstOrDefaultAsync(c => c.Id == id && c.UsuarioId == _propietario.UsuarioId);
        if (consulta == null)
        {
            return NotFound();
        }
        return consulta;
    }

    // POST: /api/Consultas
    [HttpPost]
    public async Task<ActionResult<Consulta>> Crear(ConsultaDto datos)
    {
        var nueva = new Consulta
        {
            UsuarioId = _propietario.UsuarioId,
            FechaHora = datos.FechaHora,
            Motivo = datos.Motivo,
            Profesional = datos.Profesional,
            Especialidad = datos.Especialidad,
            Observaciones = datos.Observaciones,
            Indicaciones = datos.Indicaciones
        };

        _db.Consultas.Add(nueva);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(ObtenerPorId), new { id = nueva.Id }, nueva);
    }

    // PUT: /api/Consultas/1
    [HttpPut("{id}")]
    public async Task<IActionResult> Actualizar(int id, ConsultaDto datos)
    {
        var consulta = await _db.Consultas
            .FirstOrDefaultAsync(c => c.Id == id && c.UsuarioId == _propietario.UsuarioId);
        if (consulta == null)
        {
            return NotFound();
        }

        consulta.FechaHora = datos.FechaHora;
        consulta.Motivo = datos.Motivo;
        consulta.Profesional = datos.Profesional;
        consulta.Especialidad = datos.Especialidad;
        consulta.Observaciones = datos.Observaciones;
        consulta.Indicaciones = datos.Indicaciones;

        await _db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE: /api/Consultas/1
    [HttpDelete("{id}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        var consulta = await _db.Consultas
            .FirstOrDefaultAsync(c => c.Id == id && c.UsuarioId == _propietario.UsuarioId);
        if (consulta == null)
        {
            return NotFound();
        }

        _db.Consultas.Remove(consulta);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
