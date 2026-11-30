// Medicamento actual o anterior (registro informativo).
export interface IMedicamento {
  id: number
  nombre: string
  presentacion: string | null
  dosis: string | null
  frecuencia: string | null
  fechaInicio: string
  fechaFin: string | null
  profesional: string | null
  observaciones: string | null
  esActual: boolean
}
