using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Vitalia.Api.Data;
using Vitalia.Api.Dtos;
using Vitalia.Api.Models;

namespace Vitalia.Api.Controllers;

// Ruta base: /api/Antecedentes. Antecedentes personales y familiares del propietario.
[ApiController]
[Route("api/[controller]")]
public class AntecedentesController : ControllerBase
{
    private readonly VitaliaDbContext _db;
    private readonly Propietario _propietario;

    public AntecedentesController(VitaliaDbContext db, Propietario propietario)
    {
        _db = db;
        _propietario = propietario;
    }

    // GET: /api/Antecedentes
    [HttpGet]
    public async Task<ActionResult<List<Antecedente>>> ObtenerTodos()
    {
        return await _db.Antecedentes
            .Where(a => a.UsuarioId == _propietario.UsuarioId)
            .OrderBy(a => a.Descripcion)
            .ToListAsync();
    }

    // GET: /api/Antecedentes/1
    [HttpGet("{id}")]
    public async Task<ActionResult<Antecedente>> ObtenerPorId(int id)
    {
        var antecedente = await _db.Antecedentes
            .FirstOrDefaultAsync(a => a.Id == id && a.UsuarioId == _propietario.UsuarioId);
        if (antecedente == null)
        {
            return NotFound();
        }
        return antecedente;
    }

    // POST: /api/Antecedentes
    [HttpPost]
    public async Task<ActionResult<Antecedente>> Crear(AntecedenteDto datos)
    {
        var nuevo = new Antecedente
        {
            UsuarioId = _propietario.UsuarioId,
            Descripcion = datos.Descripcion,
            Tipo = datos.Tipo,
            FechaDiagnostico = datos.FechaDiagnostico,
            EsFamiliar = datos.EsFamiliar,
            Observaciones = datos.Observaciones
        };

        _db.Antecedentes.Add(nuevo);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(ObtenerPorId), new { id = nuevo.Id }, nuevo);
    }

    // PUT: /api/Antecedentes/1
    [HttpPut("{id}")]
    public async Task<IActionResult> Actualizar(int id, AntecedenteDto datos)
    {
        var antecedente = await _db.Antecedentes
            .FirstOrDefaultAsync(a => a.Id == id && a.UsuarioId == _propietario.UsuarioId);
        if (antecedente == null)
        {
            return NotFound();
        }

        antecedente.Descripcion = datos.Descripcion;
        antecedente.Tipo = datos.Tipo;
        antecedente.FechaDiagnostico = datos.FechaDiagnostico;
        antecedente.EsFamiliar = datos.EsFamiliar;
        antecedente.Observaciones = datos.Observaciones;

        await _db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE: /api/Antecedentes/1
    [HttpDelete("{id}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        var antecedente = await _db.Antecedentes
            .FirstOrDefaultAsync(a => a.Id == id && a.UsuarioId == _propietario.UsuarioId);
        if (antecedente == null)
        {
            return NotFound();
        }

        _db.Antecedentes.Remove(antecedente);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
