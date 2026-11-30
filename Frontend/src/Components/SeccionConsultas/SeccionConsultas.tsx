import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import { useConsultasApi } from '../../Hooks/useConsultasApi'
import type { IConsulta } from '../../Interfaces/IConsulta'
import FormularioConsulta from '../FormularioConsulta/FormularioConsulta'
import Modal from '../Modal/Modal'

// Sección de consultas médicas (historial): tabla, alta, edición y borrado.
export default function SeccionConsultas() {
  const { consultas, cargando, cargarConsultas, crearConsulta, actualizarConsulta, eliminarConsulta } =
    useConsultasApi()

  const [mostrarModal, setMostrarModal] = useState(false)
  const [consultaEditando, setConsultaEditando] = useState<IConsulta | undefined>(undefined)

  useEffect(() => {
    cargarConsultas()
  }, [])

  function abrirNuevo() {
    setConsultaEditando(undefined)
    setMostrarModal(true)
  }

  function abrirEditar(consulta: IConsulta) {
    setConsultaEditando(consulta)
    setMostrarModal(true)
  }

  async function guardar(datos: Omit<IConsulta, 'id' | 'estado'>) {
    try {
      if (consultaEditando) {
        await actualizarConsulta({ id: consultaEditando.id, estado: consultaEditando.estado, ...datos })
      } else {
        await crearConsulta(datos)
      }
      setMostrarModal(false)
      Swal.fire('Listo', 'La consulta se guardó correctamente.', 'success')
    } catch (error) {
      mostrarError(error)
    }
  }

  async function confirmarEliminar(consulta: IConsulta) {
    const respuesta = await Swal.fire({
      title: '¿Eliminar consulta?',
      text: `Se borrará la consulta "${consulta.motivo}".`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    })
    if (!respuesta.isConfirmed) return

    try {
      await eliminarConsulta(consulta.id)
      Swal.fire('Eliminado', 'La consulta se eliminó.', 'success')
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
        <h1>Consultas médicas</h1>
        <button type="button" className="boton" onClick={abrirNuevo}>
          Nueva consulta
        </button>
      </div>

      {cargando && <p>Cargando...</p>}
      {!cargando && consultas.length === 0 && (
        <p>Todavía no registraste consultas. Podés agregar una con “Nueva consulta”.</p>
      )}

      {consultas.length > 0 && (
        <table className="tabla">
          <thead>
            <tr>
              <th>Fecha y hora</th>
              <th>Motivo</th>
              <th>Profesional</th>
              <th>Especialidad</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {consultas.map((consulta) => (
              <tr key={consulta.id}>
                <td>{consulta.fechaHora.replace('T', ' ').slice(0, 16)}</td>
                <td>{consulta.motivo}</td>
                <td>{consulta.profesional ?? '-'}</td>
                <td>{consulta.especialidad ?? '-'}</td>
                <td className="acciones">
                  <button type="button" className="boton secundario" onClick={() => abrirEditar(consulta)}>
                    Editar
                  </button>
                  <button type="button" className="boton peligro" onClick={() => confirmarEliminar(consulta)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {mostrarModal && (
        <Modal titulo={consultaEditando ? 'Editar consulta' : 'Nueva consulta'} onCerrar={() => setMostrarModal(false)}>
          <FormularioConsulta
            consulta={consultaEditando}
            onGuardar={guardar}
            onCancelar={() => setMostrarModal(false)}
          />
        </Modal>
      )}
    </section>
  )
}
