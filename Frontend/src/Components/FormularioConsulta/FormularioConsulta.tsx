import type { FormEvent } from 'react'
import type { IConsulta } from '../../Interfaces/IConsulta'

interface PropsFormularioConsulta {
  consulta?: IConsulta // si viene, edita; si no, crea
  onGuardar: (datos: Omit<IConsulta, 'id' | 'estado'>) => void
  onCancelar: () => void
}

// Formulario de consulta médica. Solo los campos de motivo y fecha son obligatorios.
export default function FormularioConsulta({ consulta, onGuardar, onCancelar }: PropsFormularioConsulta) {
  function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)

    onGuardar({
      fechaHora: String(datos.get('fechaHora')),
      motivo: String(datos.get('motivo')),
      profesional: String(datos.get('profesional')) || null,
      especialidad: String(datos.get('especialidad')) || null,
      observaciones: String(datos.get('observaciones')) || null,
      indicaciones: String(datos.get('indicaciones')) || null,
    })
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <label>
        Fecha y hora
        <input name="fechaHora" type="datetime-local" required defaultValue={consulta?.fechaHora.slice(0, 16) ?? ''} />
      </label>
      <label>
        Motivo de consulta
        <input name="motivo" required defaultValue={consulta?.motivo ?? ''} />
      </label>
      <label>
        Profesional
        <input name="profesional" defaultValue={consulta?.profesional ?? ''} />
      </label>
      <label>
        Especialidad
        <input name="especialidad" defaultValue={consulta?.especialidad ?? ''} />
      </label>
      <label>
        Observaciones
        <input name="observaciones" defaultValue={consulta?.observaciones ?? ''} />
      </label>
      <label>
        Indicaciones recibidas
        <input name="indicaciones" defaultValue={consulta?.indicaciones ?? ''} />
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
