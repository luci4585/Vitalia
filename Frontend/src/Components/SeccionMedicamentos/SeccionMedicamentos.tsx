import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import { useMedicamentosApi } from '../../Hooks/useMedicamentosApi'
import type { IMedicamento } from '../../Interfaces/IMedicamento'
import FormularioMedicamento from '../FormularioMedicamento/FormularioMedicamento'
import Modal from '../Modal/Modal'

// Sección de medicamentos (registro informativo, no receta): tabla, alta, edición y borrado.
export default function SeccionMedicamentos() {
  const { medicamentos, cargando, cargarMedicamentos, crearMedicamento, actualizarMedicamento, eliminarMedicamento } =
    useMedicamentosApi()

  const [mostrarModal, setMostrarModal] = useState(false)
  const [medicamentoEditando, setMedicamentoEditando] = useState<IMedicamento | undefined>(undefined)

  useEffect(() => {
    cargarMedicamentos()
  }, [])

  function abrirNuevo() {
    setMedicamentoEditando(undefined)
    setMostrarModal(true)
  }

  function abrirEditar(medicamento: IMedicamento) {
    setMedicamentoEditando(medicamento)
    setMostrarModal(true)
  }

  async function guardar(datos: Omit<IMedicamento, 'id'>) {
    try {
      if (medicamentoEditando) {
        await actualizarMedicamento({ id: medicamentoEditando.id, ...datos })
      } else {
        await crearMedicamento(datos)
      }
      setMostrarModal(false)
      Swal.fire('Listo', 'El medicamento se guardó correctamente.', 'success')
    } catch (error) {
      mostrarError(error)
    }
  }

  async function confirmarEliminar(medicamento: IMedicamento) {
    const respuesta = await Swal.fire({
      title: '¿Eliminar medicamento?',
      text: `Se borrará "${medicamento.nombre}".`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    })
    if (!respuesta.isConfirmed) return

    try {
      await eliminarMedicamento(medicamento.id)
      Swal.fire('Eliminado', 'El medicamento se eliminó.', 'success')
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
        <h1>Medicamentos</h1>
        <button type="button" className="boton" onClick={abrirNuevo}>
          Nuevo medicamento
        </button>
      </div>

      {cargando && <p>Cargando...</p>}
      {!cargando && medicamentos.length === 0 && (
        <p>Todavía no registraste medicamentos. Podés agregar uno con “Nuevo medicamento”.</p>
      )}

      {medicamentos.length > 0 && (
        <table className="tabla">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Dosis</th>
              <th>Frecuencia</th>
              <th>Inicio</th>
              <th>Fin</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {medicamentos.map((medicamento) => (
              <tr key={medicamento.id}>
                <td>{medicamento.nombre}</td>
                <td>{medicamento.dosis ?? '-'}</td>
                <td>{medicamento.frecuencia ?? '-'}</td>
                <td>{medicamento.fechaInicio.slice(0, 10)}</td>
                <td>{medicamento.fechaFin?.slice(0, 10) ?? '-'}</td>
                <td>{medicamento.esActual ? 'Actual' : 'Anterior'}</td>
                <td className="acciones">
                  <button type="button" className="boton secundario" onClick={() => abrirEditar(medicamento)}>
                    Editar
                  </button>
                  <button type="button" className="boton peligro" onClick={() => confirmarEliminar(medicamento)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {mostrarModal && (
        <Modal
          titulo={medicamentoEditando ? 'Editar medicamento' : 'Nuevo medicamento'}
          onCerrar={() => setMostrarModal(false)}
        >
          <FormularioMedicamento
            medicamento={medicamentoEditando}
            onGuardar={guardar}
            onCancelar={() => setMostrarModal(false)}
          />
        </Modal>
      )}
    </section>
  )
}
