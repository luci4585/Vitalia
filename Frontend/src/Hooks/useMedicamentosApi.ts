import { useState } from 'react'
import type { IMedicamento } from '../Interfaces/IMedicamento'

const URL_MEDICAMENTOS = '/api/Medicamentos'

// Hook: medicamentos y operaciones CRUD contra el backend.
export function useMedicamentosApi() {
  const [medicamentos, setMedicamentos] = useState<IMedicamento[]>([])
  const [cargando, setCargando] = useState(true) // empieza en true: evita mostrar "No hay..." antes de cargar

  async function cargarMedicamentos() {
    setCargando(true)
    try {
      const respuesta = await fetch(URL_MEDICAMENTOS)
      if (!respuesta.ok) throw new Error('No se pudieron cargar los medicamentos.')
      setMedicamentos(await respuesta.json())
    } finally {
      setCargando(false)
    }
  }

  async function crearMedicamento(nuevo: Omit<IMedicamento, 'id'>) {
    const respuesta = await fetch(URL_MEDICAMENTOS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevo),
    })
    if (!respuesta.ok) throw new Error(await respuesta.text())
    await cargarMedicamentos()
  }

  async function actualizarMedicamento(medicamento: IMedicamento) {
    const respuesta = await fetch(`${URL_MEDICAMENTOS}/${medicamento.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(medicamento),
    })
    if (!respuesta.ok) throw new Error('No se pudo actualizar el medicamento.')
    await cargarMedicamentos()
  }

  async function eliminarMedicamento(id: number) {
    const respuesta = await fetch(`${URL_MEDICAMENTOS}/${id}`, { method: 'DELETE' })
    if (!respuesta.ok) throw new Error('No se pudo eliminar el medicamento.')
    await cargarMedicamentos()
  }

  return {
    medicamentos,
    cargando,
    cargarMedicamentos,
    crearMedicamento,
    actualizarMedicamento,
    eliminarMedicamento,
  }
}
