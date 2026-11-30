import { useState } from 'react'
import type { IAlergia } from '../Interfaces/IAlergia'

const URL_ALERGIAS = '/api/Alergias'

// Hook: alergias y operaciones CRUD contra el backend.
export function useAlergiasApi() {
  const [alergias, setAlergias] = useState<IAlergia[]>([])
  const [cargando, setCargando] = useState(true) // empieza en true: evita mostrar "No hay..." antes de cargar

  async function cargarAlergias() {
    setCargando(true)
    try {
      const respuesta = await fetch(URL_ALERGIAS)
      if (!respuesta.ok) throw new Error('No se pudieron cargar las alergias.')
      setAlergias(await respuesta.json())
    } finally {
      setCargando(false)
    }
  }

  async function crearAlergia(nueva: Omit<IAlergia, 'id'>) {
    const respuesta = await fetch(URL_ALERGIAS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nueva),
    })
    if (!respuesta.ok) throw new Error(await respuesta.text())
    await cargarAlergias()
  }

  async function actualizarAlergia(alergia: IAlergia) {
    const respuesta = await fetch(`${URL_ALERGIAS}/${alergia.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(alergia),
    })
    if (!respuesta.ok) throw new Error('No se pudo actualizar la alergia.')
    await cargarAlergias()
  }

  async function eliminarAlergia(id: number) {
    const respuesta = await fetch(`${URL_ALERGIAS}/${id}`, { method: 'DELETE' })
    if (!respuesta.ok) throw new Error('No se pudo eliminar la alergia.')
    await cargarAlergias()
  }

  return { alergias, cargando, cargarAlergias, crearAlergia, actualizarAlergia, eliminarAlergia }
}
