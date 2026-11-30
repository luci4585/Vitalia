import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import { useVacunasApi } from '../../Hooks/useVacunasApi'
import type { IVacuna } from '../../Interfaces/IVacuna'
import FormularioVacuna from '../FormularioVacuna/FormularioVacuna'
import Modal from '../Modal/Modal'

// Sección de vacunación: tabla, alta, edición y borrado. No incluye calendario de vacunación.
export default function SeccionVacunas() {
  const { vacunas, cargando, cargarVacunas, crearVacuna, actualizarVacuna, eliminarVacuna } = useVacunasApi()

  const [mostrarModal, setMostrarModal] = useState(false)
  const [vacunaEditando, setVacunaEditando] = useState<IVacuna | undefined>(undefined)

  useEffect(() => {
    cargarVacunas()
  }, [])

  function abrirNuevo() {
    setVacunaEditando(undefined)
    setMostrarModal(true)
  }

  function abrirEditar(vacuna: IVacuna) {
    setVacunaEditando(vacuna)
    setMostrarModal(true)
  }

  async function guardar(datos: Omit<IVacuna, 'id'>) {
    try {
      if (vacunaEditando) {
        await actualizarVacuna({ id: vacunaEditando.id, ...datos })
      } else {
        await crearVacuna(datos)
      }
      setMostrarModal(false)
      Swal.fire('Listo', 'La vacuna se guardó correctamente.', 'success')
    } catch (error) {
      mostrarError(error)
    }
  }

  async function confirmarEliminar(vacuna: IVacuna) {
    const respuesta = await Swal.fire({
      title: '¿Eliminar vacuna?',
      text: `Se borrará "${vacuna.nombre}".`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    })
    if (!respuesta.isConfirmed) return

    try {
      await eliminarVacuna(vacuna.id)
      Swal.fire('Eliminado', 'La vacuna se eliminó.', 'success')
    } catch (error) {
      mostrarError(error)
    }
  }

  function mostrarError(error: unknown) {
    const mensaje = error instanceof Error ? error.message : 'Ocurrió un error inesperado.'
    Swal.fire('Error', mensaje, 'error')
  }

  return (
    <section>
      <div className="seccion-cabecera">
        <h1>Vacunación</h1>
        <button type="button" className="boton" onClick={abrirNuevo}>
          Nueva vacuna
        </button>
      </div>

      {cargando && <p>Cargando...</p>}
      {!cargando && vacunas.length === 0 && (
        <p>Todavía no registraste vacunas. Podés agregar una con “Nueva vacuna”.</p>
      )}

      {vacunas.length > 0 && (
        <table className="tabla">
          <thead>
            <tr>
              <th>Vacuna</th>
              <th>Fecha de aplicación</th>
              <th>Dosis</th>
              <th>Observaciones</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {vacunas.map((vacuna) => (
              <tr key={vacuna.id}>
                <td>{vacuna.nombre}</td>
                <td>{vacuna.fechaAplicacion.slice(0, 10)}</td>
                <td>{vacuna.dosis ?? '-'}</td>
                <td>{vacuna.observaciones ?? '-'}</td>
                <td className="acciones">
                  <button type="button" className="boton secundario" onClick={() => abrirEditar(vacuna)}>
                    Editar
                  </button>
                  <button type="button" className="boton peligro" onClick={() => confirmarEliminar(vacuna)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {mostrarModal && (
        <Modal titulo={vacunaEditando ? 'Editar vacuna' : 'Nueva vacuna'} onCerrar={() => setMostrarModal(false)}>
          <FormularioVacuna vacuna={vacunaEditando} onGuardar={guardar} onCancelar={() => setMostrarModal(false)} />
        </Modal>
      )}
    </section>
  )
}
