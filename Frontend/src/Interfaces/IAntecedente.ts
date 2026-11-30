// Antecedente médico personal o familiar.
export interface IAntecedente {
  id: number
  descripcion: string
  tipo: string
  fechaDiagnostico: string | null
  esFamiliar: boolean
  observaciones: string | null
}
