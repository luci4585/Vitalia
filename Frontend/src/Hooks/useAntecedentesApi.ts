import { useState } from 'react'
import type { IAntecedente } from '../Interfaces/IAntecedente'

const URL_ANTECEDENTES = '/api/Antecedentes'

// Hook: antecedentes médicos y operaciones CRUD contra el backend.
export function useAntecedentesApi() {
  const [antecedentes, setAntecedentes] = useState<IAntecedente[]>([])
  const [cargando, setCargando] = useState(true) // empieza en true: evita mostrar "No hay..." antes de cargar

  async function cargarAntecedentes() {
    setCargando(true)
    try {
      const respuesta = await fetch(URL_ANTECEDENTES)
      if (!respuesta.ok) throw new Error('No se pudieron cargar los antecedentes.')
      setAntecedentes(await respuesta.json())
    } finally {
      setCargando(false)
    }
  }

  async function crearAntecedente(nuevo: Omit<IAntecedente, 'id'>) {
    const respuesta = await fetch(URL_ANTECEDENTES, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevo),
    })
    if (!respuesta.ok) throw new Error(await respuesta.text())
    await cargarAntecedentes()
  }

  async function actualizarAntecedente(antecedente: IAntecedente) {
    const respuesta = await fetch(`${URL_ANTECEDENTES}/${antecedente.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(antecedente),
    })
    if (!respuesta.ok) throw new Error('No se pudo actualizar el antecedente.')
    await cargarAntecedentes()
  }

  async function eliminarAntecedente(id: number) {
    const respuesta = await fetch(`${URL_ANTECEDENTES}/${id}`, { method: 'DELETE' })
    if (!respuesta.ok) throw new Error('No se pudo eliminar el antecedente.')
    await cargarAntecedentes()
  }

  return { antecedentes, cargando, cargarAntecedentes, crearAntecedente, actualizarAntecedente, eliminarAntecedente }
}
