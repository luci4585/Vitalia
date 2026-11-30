import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import { useMiPerfilApi } from '../../Hooks/useMiPerfilApi'
import type { IUsuario } from '../../Interfaces/IUsuario'
import FormularioPerfil from '../FormularioPerfil/FormularioPerfil'
import Modal from '../Modal/Modal'

// Mi perfil: muestra y permite editar los datos personales de la persona dueña del historial.
export default function SeccionPerfil() {
  const { perfil, cargando, cargarPerfil, guardarPerfil } = useMiPerfilApi()

  const [mostrarModal, setMostrarModal] = useState(false)

  useEffect(() => {
    cargarPerfil()
  }, [])

  async function guardar(datos: Omit<IUsuario, 'id'>) {
    try {
      await guardarPerfil(datos)
      setMostrarModal(false)
      Swal.fire('Listo', 'Tu perfil se guardó correctamente.', 'success')
    } catch (error) {
      const mensaje = error instanceof Error ? error.message : 'Ocurrió un error inesperado.'
      Swal.fire('Error', mensaje, 'error')
    }
  }

  return (
    <section>
      <div className="seccion-cabecera">
        <h1>Mi perfil</h1>
        {perfil && (
          <button type="button" className="boton" onClick={() => setMostrarModal(true)}>
            Editar perfil
          </button>
        )}
      </div>

      {cargando && <p>Cargando...</p>}

      {perfil && (
        <table className="tabla">
          <tbody>
            <tr>
              <th>Nombre</th>
              <td>{perfil.nombre}</td>
            </tr>
            <tr>
              <th>Apellido</th>
              <td>{perfil.apellido}</td>
            </tr>
            <tr>
              <th>Fecha de nacimiento</th>
              <td>{perfil.fechaNacimiento.slice(0, 10)}</td>
            </tr>
            <tr>
              <th>Sexo</th>
              <td>{perfil.sexo ?? '-'}</td>
            </tr>
            <tr>
              <th>Grupo sanguíneo</th>
              <td>{perfil.grupoSanguineo ?? '-'}</td>
            </tr>
            <tr>
              <th>Teléfono de contacto</th>
              <td>{perfil.telefono ?? '-'}</td>
            </tr>
            <tr>
              <th>Email</th>
              <td>{perfil.email}</td>
            </tr>
            <tr>
              <th>Información adicional</th>
              <td>{perfil.informacionAdicional ?? '-'}</td>
            </tr>
          </tbody>
        </table>
      )}

      {mostrarModal && perfil && (
        <Modal titulo="Editar mi perfil" onCerrar={() => setMostrarModal(false)}>
          <FormularioPerfil perfil={perfil} onGuardar={guardar} onCancelar={() => setMostrarModal(false)} />
        </Modal>
      )}
    </section>
  )
}
