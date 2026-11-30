import type { FormEvent } from 'react'
import type { IEstudio } from '../../Interfaces/IEstudio'

interface PropsFormularioEstudio {
  estudio?: IEstudio // si viene, edita; si no, crea
  onGuardar: (datos: Omit<IEstudio, 'id'>) => void
  onCancelar: () => void
}

// Formulario de estudio médico. Guarda el resultado tal como lo informó la persona.
export default function FormularioEstudio({ estudio, onGuardar, onCancelar }: PropsFormularioEstudio) {
  function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)

    onGuardar({
      nombre: String(datos.get('nombre')),
      tipo: String(datos.get('tipo')),
      fecha: String(datos.get('fecha')),
      profesional: String(datos.get('profesional')) || null,
      resultado: String(datos.get('resultado')) || null,
      observaciones: String(datos.get('observaciones')) || null,
    })
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <label>
        Nombre del estudio
        <input name="nombre" required defaultValue={estudio?.nombre ?? ''} />
      </label>
      <label>
        Tipo de estudio
        <input name="tipo" required placeholder="Por ejemplo: análisis de sangre, radiografía" defaultValue={estudio?.tipo ?? ''} />
      </label>
      <label>
        Fecha de realización
        <input name="fecha" type="date" required defaultValue={estudio?.fecha.slice(0, 10) ?? ''} />
      </label>
      <label>
        Profesional o institución (opcional)
        <input name="profesional" defaultValue={estudio?.profesional ?? ''} />
      </label>
      <label>
        Resultado o descripción
        <input name="resultado" defaultValue={estudio?.resultado ?? ''} />
      </label>
      <label>
        Observaciones
        <input name="observaciones" defaultValue={estudio?.observaciones ?? ''} />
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
