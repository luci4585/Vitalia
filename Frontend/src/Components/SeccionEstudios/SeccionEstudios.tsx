import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import { useEstudiosApi } from '../../Hooks/useEstudiosApi'
import type { IEstudio } from '../../Interfaces/IEstudio'
import FormularioEstudio from '../FormularioEstudio/FormularioEstudio'
import Modal from '../Modal/Modal'

// Sección de estudios y análisis médicos: tabla, alta, edición y borrado.
export default function SeccionEstudios() {
  const { estudios, cargando, cargarEstudios, crearEstudio, actualizarEstudio, eliminarEstudio } = useEstudiosApi()

  const [mostrarModal, setMostrarModal] = useState(false)
  const [estudioEditando, setEstudioEditando] = useState<IEstudio | undefined>(undefined)

  useEffect(() => {
    cargarEstudios()
  }, [])

  function abrirNuevo() {
    setEstudioEditando(undefined)
    setMostrarModal(true)
  }

  function abrirEditar(estudio: IEstudio) {
    setEstudioEditando(estudio)
    setMostrarModal(true)
  }

  async function guardar(datos: Omit<IEstudio, 'id'>) {
    try {
      if (estudioEditando) {
        await actualizarEstudio({ id: estudioEditando.id, ...datos })
      } else {
        await crearEstudio(datos)
      }
      setMostrarModal(false)
      Swal.fire('Listo', 'El estudio se guardó correctamente.', 'success')
    } catch (error) {
      mostrarError(error)
    }
  }

  async function confirmarEliminar(estudio: IEstudio) {
    const respuesta = await Swal.fire({
      title: '¿Eliminar estudio?',
      text: `Se borrará "${estudio.nombre}".`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    })
    if (!respuesta.isConfirmed) return

    try {
      await eliminarEstudio(estudio.id)
      Swal.fire('Eliminado', 'El estudio se eliminó.', 'success')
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
        <h1>Estudios médicos</h1>
        <button type="button" className="boton" onClick={abrirNuevo}>
          Nuevo estudio
        </button>
      </div>

      {cargando && <p>Cargando...</p>}
      {!cargando && estudios.length === 0 && (
        <p>Todavía no registraste estudios. Podés agregar uno con “Nuevo estudio”.</p>
      )}

      {estudios.length > 0 && (
        <table className="tabla">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Nombre</th>
              <th>Tipo</th>
              <th>Resultado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {estudios.map((estudio) => (
              <tr key={estudio.id}>
                <td>{estudio.fecha.slice(0, 10)}</td>
                <td>{estudio.nombre}</td>
                <td>{estudio.tipo}</td>
                <td>{estudio.resultado ?? '-'}</td>
                <td className="acciones">
                  <button type="button" className="boton secundario" onClick={() => abrirEditar(estudio)}>
                    Editar
                  </button>
                  <button type="button" className="boton peligro" onClick={() => confirmarEliminar(estudio)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {mostrarModal && (
        <Modal titulo={estudioEditando ? 'Editar estudio' : 'Nuevo estudio'} onCerrar={() => setMostrarModal(false)}>
          <FormularioEstudio estudio={estudioEditando} onGuardar={guardar} onCancelar={() => setMostrarModal(false)} />
        </Modal>
      )}
    </section>
  )
}
