import type { FormEvent } from 'react'
import type { IUsuario } from '../../Interfaces/IUsuario'

interface PropsFormularioPerfil {
  perfil: IUsuario
  onGuardar: (datos: Omit<IUsuario, 'id'>) => void
  onCancelar: () => void
}

// Formulario de perfil personal. Lee los campos con FormData al enviar.
// defaultValue muestra los datos actuales.
export default function FormularioPerfil({ perfil, onGuardar, onCancelar }: PropsFormularioPerfil) {
  function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)

    onGuardar({
      nombre: String(datos.get('nombre')),
      apellido: String(datos.get('apellido')),
      email: String(datos.get('email')),
      telefono: String(datos.get('telefono')) || null, // texto vacío se guarda como null
      fechaNacimiento: String(datos.get('fechaNacimiento')),
      sexo: String(datos.get('sexo')) || null,
      grupoSanguineo: String(datos.get('grupoSanguineo')) || null,
      informacionAdicional: String(datos.get('informacionAdicional')) || null,
    })
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <label>
        Nombre
        <input name="nombre" required defaultValue={perfil.nombre} />
      </label>
      <label>
        Apellido
        <input name="apellido" required defaultValue={perfil.apellido} />
      </label>
      <label>
        Fecha de nacimiento
        <input name="fechaNacimiento" type="date" required defaultValue={perfil.fechaNacimiento.slice(0, 10)} />
      </label>
      <label>
        Sexo (opcional)
        <input name="sexo" defaultValue={perfil.sexo ?? ''} />
      </label>
      <label>
        Grupo sanguíneo (si lo conocés)
        <input name="grupoSanguineo" defaultValue={perfil.grupoSanguineo ?? ''} />
      </label>
      <label>
        Teléfono de contacto
        <input name="telefono" defaultValue={perfil.telefono ?? ''} />
      </label>
      <label>
        Email
        <input name="email" type="email" required defaultValue={perfil.email} />
      </label>
      <label>
        Información adicional relevante
        <input name="informacionAdicional" defaultValue={perfil.informacionAdicional ?? ''} />
      </label>

      <div className="formulario-acciones">
        <button type="button" className="boton secundario" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="submit" className="boton">
          Guardar
        </button>
      </div>
    </form>
  )
}
