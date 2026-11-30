import { useState } from 'react'
import type { IEstudio } from '../Interfaces/IEstudio'

const URL_ESTUDIOS = '/api/Estudios'

// Hook: estudios médicos y operaciones CRUD contra el backend.
export function useEstudiosApi() {
  const [estudios, setEstudios] = useState<IEstudio[]>([])
  const [cargando, setCargando] = useState(true) // empieza en true: evita mostrar "No hay..." antes de cargar

  async function cargarEstudios() {
    setCargando(true)
    try {
      const respuesta = await fetch(URL_ESTUDIOS)
      if (!respuesta.ok) throw new Error('No se pudieron cargar los estudios.')
      setEstudios(await respuesta.json())
    } finally {
      setCargando(false)
    }
  }

  async function crearEstudio(nuevo: Omit<IEstudio, 'id'>) {
    const respuesta = await fetch(URL_ESTUDIOS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevo),
    })
    if (!respuesta.ok) throw new Error(await respuesta.text())
    await cargarEstudios()
  }

  async function actualizarEstudio(estudio: IEstudio) {
    const respuesta = await fetch(`${URL_ESTUDIOS}/${estudio.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(estudio),
    })
    if (!respuesta.ok) throw new Error('No se pudo actualizar el estudio.')
    await cargarEstudios()
  }

  async function eliminarEstudio(id: number) {
    const respuesta = await fetch(`${URL_ESTUDIOS}/${id}`, { method: 'DELETE' })
    if (!respuesta.ok) throw new Error('No se pudo eliminar el estudio.')
    await cargarEstudios()
  }

  return { estudios, cargando, cargarEstudios, crearEstudio, actualizarEstudio, eliminarEstudio }
}
