// Medición personal (signos vitales) tal como la devuelve el backend.
export interface IRegistroSalud {
  id: number
  usuarioId: number
  fecha: string
  pesoKg: number | null
  frecuenciaCardiaca: number | null
  notas: string | null
}
