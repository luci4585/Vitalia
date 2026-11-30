// Vacuna recibida por la persona.
export interface IVacuna {
  id: number
  nombre: string
  fechaAplicacion: string
  dosis: number | null
  observaciones: string | null
}
