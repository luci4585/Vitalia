namespace Vitalia.Api.Dtos;

// Datos que la interfaz envía al crear o editar.
// No incluyen Id ni UsuarioId: el backend asigna el propietario, nunca el cliente.

public record PerfilDto(
    string Nombre,
    string Apellido,
    string Email,
    string? Telefono,
    DateTime FechaNacimiento,
    string? Sexo,
    string? GrupoSanguineo,
    string? InformacionAdicional);

public record ConsultaDto(
    DateTime FechaHora,
    string Motivo,
    string? Profesional,
    string? Especialidad,
    string? Observaciones,
    string? Indicaciones);

public record RegistroSaludDto(
    DateTime Fecha,
    decimal? PesoKg,
    int? FrecuenciaCardiaca,
    string? Notas);

public record AntecedenteDto(
    string Descripcion,
    string Tipo,
    DateTime? FechaDiagnostico,
    bool EsFamiliar,
    string? Observaciones);

public record AlergiaDto(
    string Sustancia,
    string Tipo,
    string? Reaccion,
    string? Observaciones,
    DateTime FechaRegistro);

public record MedicamentoDto(
    string Nombre,
    string? Presentacion,
    string? Dosis,
    string? Frecuencia,
    DateTime FechaInicio,
    DateTime? FechaFin,
    string? Profesional,
    string? Observaciones,
    bool EsActual);

public record EstudioDto(
    string Nombre,
    string Tipo,
    DateTime Fecha,
    string? Profesional,
    string? Resultado,
    string? Observaciones);

public record VacunaDto(
    string Nombre,
    DateTime FechaAplicacion,
    int? Dosis,
    string? Observaciones);
