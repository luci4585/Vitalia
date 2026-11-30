import type { FormEvent } from 'react'
import type { IVacuna } from '../../Interfaces/IVacuna'

interface PropsFormularioVacuna {
  vacuna?: IVacuna // si viene, edita; si no, crea
  onGuardar: (datos: Omit<IVacuna, 'id'>) => void
  onCancelar: () => void
}

// Formulario de vacuna. La dosis es opcional.
export default function FormularioVacuna({ vacuna, onGuardar, onCancelar }: PropsFormularioVacuna) {
  // Fecha de hoy en la zona horaria local, para el valor inicial de "fecha de aplicación".
  const hoy = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)

  function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)

    onGuardar({
      nombre: String(datos.get('nombre')),
      fechaAplicacion: String(datos.get('fechaAplicacion')),
      dosis: datos.get('dosis') ? Number(datos.get('dosis')) : null,
      observaciones: String(datos.get('observaciones')) || null,
    })
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <label>
        Nombre de la vacuna
        <input name="nombre" required defaultValue={vacuna?.nombre ?? ''} />
      </label>
      <label>
        Fecha de aplicación
        <input name="fechaAplicacion" type="date" required defaultValue={vacuna?.fechaAplicacion.slice(0, 10) ?? hoy} />
      </label>
      <label>
        Número de dosis (si corresponde)
        <input name="dosis" type="number" min="1" defaultValue={vacuna?.dosis ?? ''} />
      </label>
      <label>
        Observaciones
        <input name="observaciones" defaultValue={vacuna?.observaciones ?? ''} />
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
