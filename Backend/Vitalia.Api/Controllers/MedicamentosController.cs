using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Vitalia.Api.Data;
using Vitalia.Api.Dtos;
using Vitalia.Api.Models;

namespace Vitalia.Api.Controllers;

// Ruta base: /api/Medicamentos. Medicamentos actuales y anteriores del propietario (registro informativo).
[ApiController]
[Route("api/[controller]")]
public class MedicamentosController : ControllerBase
{
    private readonly VitaliaDbContext _db;
    private readonly Propietario _propietario;

    public MedicamentosController(VitaliaDbContext db, Propietario propietario)
    {
        _db = db;
        _propietario = propietario;
    }

    // GET: /api/Medicamentos
    [HttpGet]
    public async Task<ActionResult<List<Medicamento>>> ObtenerTodos()
    {
        return await _db.Medicamentos
            .Where(m => m.UsuarioId == _propietario.UsuarioId)
            .OrderByDescending(m => m.FechaInicio)
            .ToListAsync();
    }

    // GET: /api/Medicamentos/1
    [HttpGet("{id}")]
    public async Task<ActionResult<Medicamento>> ObtenerPorId(int id)
    {
        var medicamento = await _db.Medicamentos
            .FirstOrDefaultAsync(m => m.Id == id && m.UsuarioId == _propietario.UsuarioId);
        if (medicamento == null)
        {
            return NotFound();
        }
        return medicamento;
    }

    // POST: /api/Medicamentos
    [HttpPost]
    public async Task<ActionResult<Medicamento>> Crear(MedicamentoDto datos)
    {
        var nuevo = new Medicamento
        {
            UsuarioId = _propietario.UsuarioId,
            Nombre = datos.Nombre,
            Presentacion = datos.Presentacion,
            Dosis = datos.Dosis,
            Frecuencia = datos.Frecuencia,
            FechaInicio = datos.FechaInicio,
            FechaFin = datos.FechaFin,
            Profesional = datos.Profesional,
            Observaciones = datos.Observaciones,
            EsActual = datos.EsActual
        };

        _db.Medicamentos.Add(nuevo);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(ObtenerPorId), new { id = nuevo.Id }, nuevo);
    }

    // PUT: /api/Medicamentos/1
    [HttpPut("{id}")]
    public async Task<IActionResult> Actualizar(int id, MedicamentoDto datos)
    {
        var medicamento = await _db.Medicamentos
            .FirstOrDefaultAsync(m => m.Id == id && m.UsuarioId == _propietario.UsuarioId);
        if (medicamento == null)
        {
            return NotFound();
        }

        medicamento.Nombre = datos.Nombre;
        medicamento.Presentacion = datos.Presentacion;
        medicamento.Dosis = datos.Dosis;
        medicamento.Frecuencia = datos.Frecuencia;
        medicamento.FechaInicio = datos.FechaInicio;
        medicamento.FechaFin = datos.FechaFin;
        medicamento.Profesional = datos.Profesional;
        medicamento.Observaciones = datos.Observaciones;
        medicamento.EsActual = datos.EsActual;

        await _db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE: /api/Medicamentos/1
    [HttpDelete("{id}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        var medicamento = await _db.Medicamentos
            .FirstOrDefaultAsync(m => m.Id == id && m.UsuarioId == _propietario.UsuarioId);
        if (medicamento == null)
        {
            return NotFound();
        }

        _db.Medicamentos.Remove(medicamento);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
