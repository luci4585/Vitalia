import type { FormEvent } from 'react'
import type { IRegistroSalud } from '../../Interfaces/IRegistroSalud'

interface PropsFormularioRegistro {
  registro?: IRegistroSalud // si viene, edita; si no, crea
  onGuardar: (datos: Omit<IRegistroSalud, 'id' | 'usuarioId'>) => void
  onCancelar: () => void
}

// Formulario de signos vitales. Los valores numéricos son opcionales.
// El dueño del registro lo asigna el backend: no se envía desde aquí.
export default function FormularioRegistro({ registro, onGuardar, onCancelar }: PropsFormularioRegistro) {
  function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)

    onGuardar({
      fecha: String(datos.get('fecha')),
      pesoKg: datos.get('pesoKg') ? Number(datos.get('pesoKg')) : null,
      frecuenciaCardiaca: datos.get('frecuenciaCardiaca') ? Number(datos.get('frecuenciaCardiaca')) : null,
      notas: String(datos.get('notas')) || null,
    })
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <label>
        Fecha
        <input name="fecha" type="date" required defaultValue={registro?.fecha.slice(0, 10) ?? ''} />
      </label>
      <label>
        Peso (kg)
        <input name="pesoKg" type="number" step="0.01" min="0" defaultValue={registro?.pesoKg ?? ''} />
      </label>
      <label>
        Frecuencia cardíaca (ppm)
        <input
          name="frecuenciaCardiaca"
          type="number"
          min="0"
          defaultValue={registro?.frecuenciaCardiaca ?? ''}
        />
      </label>
      <label>
        Notas
        <input name="notas" defaultValue={registro?.notas ?? ''} />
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
