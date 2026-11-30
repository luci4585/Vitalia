import type { FormEvent } from 'react'
import type { IAlergia } from '../../Interfaces/IAlergia'

interface PropsFormularioAlergia {
  alergia?: IAlergia // si viene, edita; si no, crea
  onGuardar: (datos: Omit<IAlergia, 'id'>) => void
  onCancelar: () => void
}

// Formulario de alergia. Es solo un registro informativo: no sugiere tratamientos.
export default function FormularioAlergia({ alergia, onGuardar, onCancelar }: PropsFormularioAlergia) {
  // Fecha de hoy en la zona horaria local, para el valor inicial de "fecha de registro".
  const hoy = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)

  function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)

    onGuardar({
      sustancia: String(datos.get('sustancia')),
      tipo: String(datos.get('tipo')),
      reaccion: String(datos.get('reaccion')) || null,
      observaciones: String(datos.get('observaciones')) || null,
      fechaRegistro: String(datos.get('fechaRegistro')),
    })
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <label>
        Sustancia o elemento
        <input name="sustancia" required defaultValue={alergia?.sustancia ?? ''} />
      </label>
      <label>
        Tipo de alergia
        <input name="tipo" required placeholder="Por ejemplo: alimentaria, medicamentosa" defaultValue={alergia?.tipo ?? ''} />
      </label>
      <label>
        Reacción conocida
        <input name="reaccion" defaultValue={alergia?.reaccion ?? ''} />
      </label>
      <label>
        Observaciones
        <input name="observaciones" defaultValue={alergia?.observaciones ?? ''} />
      </label>
      <label>
        Fecha de registro
        <input name="fechaRegistro" type="date" required defaultValue={alergia?.fechaRegistro.slice(0, 10) ?? hoy} />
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
