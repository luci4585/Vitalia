// Alergia conocida por la persona.
export interface IAlergia {
  id: number
  sustancia: string
  tipo: string
  reaccion: string | null
  observaciones: string | null
  fechaRegistro: string
}
