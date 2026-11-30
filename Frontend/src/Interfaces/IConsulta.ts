// Consulta médica registrada por la persona (antes "turno").
// "estado" es una columna heredada: se recibe, pero la interfaz no la muestra ni la envía.
export interface IConsulta {
  id: number
  fechaHora: string
  motivo: string
  profesional: string | null
  especialidad: string | null
  observaciones: string | null
  indicaciones: string | null
  estado: string
}
