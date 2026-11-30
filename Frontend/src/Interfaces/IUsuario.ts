// Perfil de la persona dueña del historial, tal como lo devuelve el backend (nombres en camelCase).
export interface IUsuario {
  id: number
  nombre: string
  apellido: string
  email: string
  telefono: string | null
  fechaNacimiento: string
  sexo: string | null
  grupoSanguineo: string | null
  informacionAdicional: string | null
}
