import type { FormEvent } from 'react'
import type { IMedicamento } from '../../Interfaces/IMedicamento'

interface PropsFormularioMedicamento {
  medicamento?: IMedicamento // si viene, edita; si no, crea
  onGuardar: (datos: Omit<IMedicamento, 'id'>) => void
  onCancelar: () => void
}

// Formulario de medicamento. Es un registro informativo: no prescribe ni recomienda dosis.
export default function FormularioMedicamento({ medicamento, onGuardar, onCancelar }: PropsFormularioMedicamento) {
  // Fecha de hoy en la zona horaria local, para el valor inicial de "fecha de inicio".
  const hoy = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)

  function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)

    onGuardar({
      nombre: String(datos.get('nombre')),
      presentacion: String(datos.get('presentacion')) || null,
      dosis: String(datos.get('dosis')) || null,
      frecuencia: String(datos.get('frecuencia')) || null,
      fechaInicio: String(datos.get('fechaInicio')),
      fechaFin: String(datos.get('fechaFin')) || null,
      profesional: String(datos.get('profesional')) || null,
      observaciones: String(datos.get('observaciones')) || null,
      esActual: datos.get('esActual') === 'on',
    })
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <label>
        Nombre del medicamento
        <input name="nombre" required defaultValue={medicamento?.nombre ?? ''} />
      </label>
      <label>
        Presentación
        <input name="presentacion" placeholder="Por ejemplo: comprimidos 500 mg" defaultValue={medicamento?.presentacion ?? ''} />
      </label>
      <label>
        Dosis indicada
        <input name="dosis" defaultValue={medicamento?.dosis ?? ''} />
      </label>
      <label>
        Frecuencia indicada
        <input name="frecuencia" defaultValue={medicamento?.frecuencia ?? ''} />
      </label>
      <label>
        Fecha de inicio
        <input name="fechaInicio" type="date" required defaultValue={medicamento?.fechaInicio.slice(0, 10) ?? hoy} />
      </label>
      <label>
        Fecha de finalización (si corresponde)
        <input name="fechaFin" type="date" defaultValue={medicamento?.fechaFin?.slice(0, 10) ?? ''} />
      </label>
      <label>
        Profesional que lo indicó (si se conoce)
        <input name="profesional" defaultValue={medicamento?.profesional ?? ''} />
      </label>
      <label>
        Observaciones
        <input name="observaciones" defaultValue={medicamento?.observaciones ?? ''} />
      </label>
      <label>
        <span>
          <input name="esActual" type="checkbox" defaultChecked={medicamento?.esActual ?? true} /> Es un medicamento
          actual
        </span>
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
