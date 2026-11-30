import { useState } from 'react'
import type { IConsulta } from '../Interfaces/IConsulta'

const URL_CONSULTAS = '/api/Consultas'

// Hook: historial de consultas y operaciones CRUD contra el backend.
export function useConsultasApi() {
  const [consultas, setConsultas] = useState<IConsulta[]>([])
  const [cargando, setCargando] = useState(true) // empieza en true: evita mostrar "No hay..." antes de cargar

  async function cargarConsultas() {
    setCargando(true)
    try {
      const respuesta = await fetch(URL_CONSULTAS)
      if (!respuesta.ok) throw new Error('No se pudieron cargar las consultas.')
      setConsultas(await respuesta.json())
    } finally {
      setCargando(false)
    }
  }

  async function crearConsulta(nueva: Omit<IConsulta, 'id' | 'estado'>) {
    const respuesta = await fetch(URL_CONSULTAS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nueva),
    })
    if (!respuesta.ok) throw new Error(await respuesta.text())
    await cargarConsultas()
  }

  async function actualizarConsulta(consulta: IConsulta) {
    const respuesta = await fetch(`${URL_CONSULTAS}/${consulta.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(consulta),
    })
    if (!respuesta.ok) throw new Error('No se pudo actualizar la consulta.')
    await cargarConsultas()
  }

  async function eliminarConsulta(id: number) {
    const respuesta = await fetch(`${URL_CONSULTAS}/${id}`, { method: 'DELETE' })
    if (!respuesta.ok) throw new Error('No se pudo eliminar la consulta.')
    await cargarConsultas()
  }

  return { consultas, cargando, cargarConsultas, crearConsulta, actualizarConsulta, eliminarConsulta }
}
