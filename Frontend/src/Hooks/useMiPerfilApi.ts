import { useState } from 'react'
import type { IUsuario } from '../Interfaces/IUsuario'

const URL_PERFIL = '/api/Usuarios/perfil'

// Hook: datos del perfil de la persona dueña del historial (no hay múltiples usuarios).
// Los errores se lanzan (throw) para que el componente los muestre al usuario.
export function useMiPerfilApi() {
  const [perfil, setPerfil] = useState<IUsuario | null>(null)
  const [cargando, setCargando] = useState(true) // empieza en true: evita mostrar "No hay..." antes de cargar

  async function cargarPerfil() {
    setCargando(true)
    try {
      const respuesta = await fetch(URL_PERFIL)
      if (!respuesta.ok) throw new Error('No se pudo cargar el perfil.')
      setPerfil(await respuesta.json())
    } finally {
      setCargando(false)
    }
  }

  async function guardarPerfil(datos: Omit<IUsuario, 'id'>) {
    const respuesta = await fetch(URL_PERFIL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    })
    if (!respuesta.ok) throw new Error(await respuesta.text())
    await cargarPerfil()
  }

  return { perfil, cargando, cargarPerfil, guardarPerfil }
}
