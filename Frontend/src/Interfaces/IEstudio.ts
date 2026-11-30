// Estudio o análisis médico realizado por la persona.
export interface IEstudio {
  id: number
  nombre: string
  tipo: string
  fecha: string
  profesional: string | null
  resultado: string | null
  observaciones: string | null
}
