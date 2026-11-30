import { useState } from 'react'
import type { IVacuna } from '../Interfaces/IVacuna'

const URL_VACUNAS = '/api/Vacunas'

// Hook: vacunas y operaciones CRUD contra el backend.
export function useVacunasApi() {
  const [vacunas, setVacunas] = useState<IVacuna[]>([])
  const [cargando, setCargando] = useState(true) // empieza en true: evita mostrar "No hay..." antes de cargar

  async function cargarVacunas() {
    setCargando(true)
    try {
      const respuesta = await fetch(URL_VACUNAS)
      if (!respuesta.ok) throw new Error('No se pudieron cargar las vacunas.')
      setVacunas(await respuesta.json())
    } finally {
      setCargando(false)
    }
  }

  async function crearVacuna(nueva: Omit<IVacuna, 'id'>) {
    const respuesta = await fetch(URL_VACUNAS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nueva),
    })
    if (!respuesta.ok) throw new Error(await respuesta.text())
    await cargarVacunas()
  }

  async function actualizarVacuna(vacuna: IVacuna) {
    const respuesta = await fetch(`${URL_VACUNAS}/${vacuna.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(vacuna),
    })
    if (!respuesta.ok) throw new Error('No se pudo actualizar la vacuna.')
    await cargarVacunas()
  }

  async function eliminarVacuna(id: number) {
    const respuesta = await fetch(`${URL_VACUNAS}/${id}`, { method: 'DELETE' })
    if (!respuesta.ok) throw new Error('No se pudo eliminar la vacuna.')
    await cargarVacunas()
  }

  return { vacunas, cargando, cargarVacunas, crearVacuna, actualizarVacuna, eliminarVacuna }
}
