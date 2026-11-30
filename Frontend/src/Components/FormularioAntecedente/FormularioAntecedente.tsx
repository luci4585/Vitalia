import type { FormEvent } from 'react'
import type { IAntecedente } from '../../Interfaces/IAntecedente'

interface PropsFormularioAntecedente {
  antecedente?: IAntecedente // si viene, edita; si no, crea
  onGuardar: (datos: Omit<IAntecedente, 'id'>) => void
  onCancelar: () => void
}

// Formulario de antecedente. Si el antecedente es de un familiar, se marca la casilla.
export default function FormularioAntecedente({ antecedente, onGuardar, onCancelar }: PropsFormularioAntecedente) {
  function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const datos = new FormData(evento.currentTarget)

    onGuardar({
      descripcion: String(datos.get('descripcion')),
      tipo: String(datos.get('tipo')),
      fechaDiagnostico: String(datos.get('fechaDiagnostico')) || null,
      esFamiliar: datos.get('esFamiliar') === 'on',
      observaciones: String(datos.get('observaciones')) || null,
    })
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <label>
        Descripción o nombre
        <input name="descripcion" required defaultValue={antecedente?.descripcion ?? ''} />
      </label>
      <label>
        Tipo de antecedente
        <input name="tipo" required placeholder="Por ejemplo: cardiológico, quirúrgico" defaultValue={antecedente?.tipo ?? ''} />
      </label>
      <label>
        Fecha de diagnóstico (aproximada, si se conoce)
        <input name="fechaDiagnostico" type="date" defaultValue={antecedente?.fechaDiagnostico?.slice(0, 10) ?? ''} />
      </label>
      <label>
        <span>
          <input name="esFamiliar" type="checkbox" defaultChecked={antecedente?.esFamiliar ?? false} /> Corresponde a un
          familiar
        </span>
      </label>
      <label>
        Observaciones
        <input name="observaciones" defaultValue={antecedente?.observaciones ?? ''} />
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
