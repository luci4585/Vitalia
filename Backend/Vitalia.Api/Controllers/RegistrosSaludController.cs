using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Vitalia.Api.Data;
using Vitalia.Api.Dtos;
using Vitalia.Api.Models;

namespace Vitalia.Api.Controllers;

// Ruta base: /api/RegistrosSalud. Se muestra en la interfaz como "Signos vitales".
[ApiController]
[Route("api/[controller]")]
public class RegistrosSaludController : ControllerBase
{
    private readonly VitaliaDbContext _db;
    private readonly Propietario _propietario;

    public RegistrosSaludController(VitaliaDbContext db, Propietario propietario)
    {
        _db = db;
        _propietario = propietario;
    }

    // GET: /api/RegistrosSalud
    [HttpGet]
    public async Task<ActionResult<List<RegistroSalud>>> ObtenerTodos()
    {
        return await _db.RegistrosSalud
            .Where(r => r.UsuarioId == _propietario.UsuarioId)
            .OrderByDescending(r => r.Fecha)
            .ToListAsync();
    }

    // GET: /api/RegistrosSalud/1
    [HttpGet("{id}")]
    public async Task<ActionResult<RegistroSalud>> ObtenerPorId(int id)
    {
        var registro = await _db.RegistrosSalud
            .FirstOrDefaultAsync(r => r.Id == id && r.UsuarioId == _propietario.UsuarioId);
        if (registro == null)
        {
            return NotFound();
        }
        return registro;
    }

    // POST: /api/RegistrosSalud
    [HttpPost]
    public async Task<ActionResult<RegistroSalud>> Crear(RegistroSaludDto datos)
    {
        var nuevo = new RegistroSalud
        {
            UsuarioId = _propietario.UsuarioId,
            Fecha = datos.Fecha,
            PesoKg = datos.PesoKg,
            FrecuenciaCardiaca = datos.FrecuenciaCardiaca,
            Notas = datos.Notas
        };

        _db.RegistrosSalud.Add(nuevo);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(ObtenerPorId), new { id = nuevo.Id }, nuevo);
    }

    // PUT: /api/RegistrosSalud/1
    [HttpPut("{id}")]
    public async Task<IActionResult> Actualizar(int id, RegistroSaludDto datos)
    {
        var registro = await _db.RegistrosSalud
            .FirstOrDefaultAsync(r => r.Id == id && r.UsuarioId == _propietario.UsuarioId);
        if (registro == null)
        {
            return NotFound();
        }

        registro.Fecha = datos.Fecha;
        registro.PesoKg = datos.PesoKg;
        registro.FrecuenciaCardiaca = datos.FrecuenciaCardiaca;
        registro.Notas = datos.Notas;

        await _db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE: /api/RegistrosSalud/1
    [HttpDelete("{id}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        var registro = await _db.RegistrosSalud
            .FirstOrDefaultAsync(r => r.Id == id && r.UsuarioId == _propietario.UsuarioId);
        if (registro == null)
        {
            return NotFound();
        }

        _db.RegistrosSalud.Remove(registro);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
