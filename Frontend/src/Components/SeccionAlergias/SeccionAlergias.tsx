import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import { useAlergiasApi } from '../../Hooks/useAlergiasApi'
import type { IAlergia } from '../../Interfaces/IAlergia'
import FormularioAlergia from '../FormularioAlergia/FormularioAlergia'
import Modal from '../Modal/Modal'

// Sección de alergias conocidas: tabla, alta, edición y borrado.
export default function SeccionAlergias() {
  const { alergias, cargando, cargarAlergias, crearAlergia, actualizarAlergia, eliminarAlergia } = useAlergiasApi()

  const [mostrarModal, setMostrarModal] = useState(false)
  const [alergiaEditando, setAlergiaEditando] = useState<IAlergia | undefined>(undefined)

  useEffect(() => {
    cargarAlergias()
  }, [])

  function abrirNuevo() {
    setAlergiaEditando(undefined)
    setMostrarModal(true)
  }

  function abrirEditar(alergia: IAlergia) {
    setAlergiaEditando(alergia)
    setMostrarModal(true)
  }

  async function guardar(datos: Omit<IAlergia, 'id'>) {
    try {
      if (alergiaEditando) {
        await actualizarAlergia({ id: alergiaEditando.id, ...datos })
      } else {
        await crearAlergia(datos)
      }
      setMostrarModal(false)
      Swal.fire('Listo', 'La alergia se guardó correctamente.', 'success')
    } catch (error) {
      mostrarError(error)
    }
  }

  async function confirmarEliminar(alergia: IAlergia) {
    const respuesta = await Swal.fire({
      title: '¿Eliminar alergia?',
      text: `Se borrará la alergia a "${alergia.sustancia}".`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    })
    if (!respuesta.isConfirmed) return

    try {
      await eliminarAlergia(alergia.id)
      Swal.fire('Eliminado', 'La alergia se eliminó.', 'success')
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
        <h1>Alergias</h1>
        <button type="button" className="boton" onClick={abrirNuevo}>
          Nueva alergia
        </button>
      </div>

      {cargando && <p>Cargando...</p>}
      {!cargando && alergias.length === 0 && (
        <p>Todavía no registraste alergias. Podés agregar una con “Nueva alergia”.</p>
      )}

      {alergias.length > 0 && (
        <table className="tabla">
          <thead>
            <tr>
              <th>Sustancia</th>
              <th>Tipo</th>
              <th>Reacción conocida</th>
              <th>Fecha de registro</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {alergias.map((alergia) => (
              <tr key={alergia.id}>
                <td>{alergia.sustancia}</td>
                <td>{alergia.tipo}</td>
                <td>{alergia.reaccion ?? '-'}</td>
                <td>{alergia.fechaRegistro.slice(0, 10)}</td>
                <td className="acciones">
                  <button type="button" className="boton secundario" onClick={() => abrirEditar(alergia)}>
                    Editar
                  </button>
                  <button type="button" className="boton peligro" onClick={() => confirmarEliminar(alergia)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {mostrarModal && (
        <Modal titulo={alergiaEditando ? 'Editar alergia' : 'Nueva alergia'} onCerrar={() => setMostrarModal(false)}>
          <FormularioAlergia alergia={alergiaEditando} onGuardar={guardar} onCancelar={() => setMostrarModal(false)} />
        </Modal>
      )}
    </section>
  )
}
