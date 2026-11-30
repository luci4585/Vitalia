import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import { useAntecedentesApi } from '../../Hooks/useAntecedentesApi'
import type { IAntecedente } from '../../Interfaces/IAntecedente'
import FormularioAntecedente from '../FormularioAntecedente/FormularioAntecedente'
import Modal from '../Modal/Modal'

// Sección de antecedentes médicos personales y familiares: tabla, alta, edición y borrado.
export default function SeccionAntecedentes() {
  const { antecedentes, cargando, cargarAntecedentes, crearAntecedente, actualizarAntecedente, eliminarAntecedente } =
    useAntecedentesApi()

  const [mostrarModal, setMostrarModal] = useState(false)
  const [antecedenteEditando, setAntecedenteEditando] = useState<IAntecedente | undefined>(undefined)

  useEffect(() => {
    cargarAntecedentes()
  }, [])

  function abrirNuevo() {
    setAntecedenteEditando(undefined)
    setMostrarModal(true)
  }

  function abrirEditar(antecedente: IAntecedente) {
    setAntecedenteEditando(antecedente)
    setMostrarModal(true)
  }

  async function guardar(datos: Omit<IAntecedente, 'id'>) {
    try {
      if (antecedenteEditando) {
        await actualizarAntecedente({ id: antecedenteEditando.id, ...datos })
      } else {
        await crearAntecedente(datos)
      }
      setMostrarModal(false)
      Swal.fire('Listo', 'El antecedente se guardó correctamente.', 'success')
    } catch (error) {
      mostrarError(error)
    }
  }

  async function confirmarEliminar(antecedente: IAntecedente) {
    const respuesta = await Swal.fire({
      title: '¿Eliminar antecedente?',
      text: `Se borrará "${antecedente.descripcion}".`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    })
    if (!respuesta.isConfirmed) return

    try {
      await eliminarAntecedente(antecedente.id)
      Swal.fire('Eliminado', 'El antecedente se eliminó.', 'success')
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
        <h1>Antecedentes médicos</h1>
        <button type="button" className="boton" onClick={abrirNuevo}>
          Nuevo antecedente
        </button>
      </div>

      {cargando && <p>Cargando...</p>}
      {!cargando && antecedentes.length === 0 && (
        <p>Todavía no registraste antecedentes. Podés agregar uno con “Nuevo antecedente”.</p>
      )}

      {antecedentes.length > 0 && (
        <table className="tabla">
          <thead>
            <tr>
              <th>Descripción</th>
              <th>Tipo</th>
              <th>Familiar</th>
              <th>Fecha de diagnóstico</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {antecedentes.map((antecedente) => (
              <tr key={antecedente.id}>
                <td>{antecedente.descripcion}</td>
                <td>{antecedente.tipo}</td>
                <td>{antecedente.esFamiliar ? 'Sí' : 'No'}</td>
                <td>{antecedente.fechaDiagnostico?.slice(0, 10) ?? '-'}</td>
                <td className="acciones">
                  <button type="button" className="boton secundario" onClick={() => abrirEditar(antecedente)}>
                    Editar
                  </button>
                  <button type="button" className="boton peligro" onClick={() => confirmarEliminar(antecedente)}>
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
          titulo={antecedenteEditando ? 'Editar antecedente' : 'Nuevo antecedente'}
          onCerrar={() => setMostrarModal(false)}
        >
          <FormularioAntecedente
            antecedente={antecedenteEditando}
            onGuardar={guardar}
            onCancelar={() => setMostrarModal(false)}
          />
        </Modal>
      )}
    </section>
  )
}
