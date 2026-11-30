import { useEffect } from 'react'
import { useAlergiasApi } from '../../Hooks/useAlergiasApi'
import { useAntecedentesApi } from '../../Hooks/useAntecedentesApi'
import { useConsultasApi } from '../../Hooks/useConsultasApi'
import { useEstudiosApi } from '../../Hooks/useEstudiosApi'
import { useMedicamentosApi } from '../../Hooks/useMedicamentosApi'
import { useMiPerfilApi } from '../../Hooks/useMiPerfilApi'
import { useRegistrosSaludApi } from '../../Hooks/useRegistrosSaludApi'

// Inicio: resumen informativo del historial personal. Solo lee datos, no los modifica.
export default function SeccionInicio() {
  const { perfil, cargarPerfil } = useMiPerfilApi()
  const { antecedentes, cargarAntecedentes } = useAntecedentesApi()
  const { alergias, cargarAlergias } = useAlergiasApi()
  const { medicamentos, cargarMedicamentos } = useMedicamentosApi()
  const { consultas, cargarConsultas } = useConsultasApi()
  const { estudios, cargarEstudios } = useEstudiosApi()
  const { registros, cargarRegistros } = useRegistrosSaludApi()

  useEffect(() => {
    cargarPerfil()
    cargarAntecedentes()
    cargarAlergias()
    cargarMedicamentos()
    cargarConsultas()
    cargarEstudios()
    cargarRegistros()
  }, [])

  const medicamentosActuales = medicamentos.filter((m) => m.esActual)

  return (
    <section>
      <div className="seccion-cabecera">
        <h1>Inicio</h1>
      </div>

      {perfil && (
        <p>
          <strong>
            {perfil.nombre} {perfil.apellido}
          </strong>
          {' · Fecha de nacimiento: '}
          {perfil.fechaNacimiento.slice(0, 10)}
          {perfil.grupoSanguineo ? ` · Grupo sanguíneo: ${perfil.grupoSanguineo}` : ''}
        </p>
      )}

      <table className="tabla">
        <tbody>
          <tr>
            <th>Antecedentes registrados</th>
            <td>{antecedentes.length}</td>
          </tr>
          <tr>
            <th>Alergias registradas</th>
            <td>{alergias.length}</td>
          </tr>
          <tr>
            <th>Medicamentos actuales</th>
            <td>{medicamentosActuales.length}</td>
          </tr>
        </tbody>
      </table>

      <h2>Últimas consultas</h2>
      {consultas.length === 0 ? (
        <p>Todavía no hay consultas registradas.</p>
      ) : (
        <ul>
          {consultas.slice(0, 3).map((consulta) => (
            <li key={consulta.id}>
              {consulta.fechaHora.replace('T', ' ').slice(0, 16)} · {consulta.motivo}
            </li>
          ))}
        </ul>
      )}

      <h2>Últimos estudios</h2>
      {estudios.length === 0 ? (
        <p>Todavía no hay estudios registrados.</p>
      ) : (
        <ul>
          {estudios.slice(0, 3).map((estudio) => (
            <li key={estudio.id}>
              {estudio.fecha.slice(0, 10)} · {estudio.nombre}
            </li>
          ))}
        </ul>
      )}

      <h2>Últimos signos vitales</h2>
      {registros.length === 0 ? (
        <p>Todavía no hay signos vitales registrados.</p>
      ) : (
        <ul>
          {registros.slice(0, 3).map((registro) => (
            <li key={registro.id}>
              {registro.fecha.slice(0, 10)} · Peso: {registro.pesoKg ?? '-'} kg · Frec. cardíaca:{' '}
              {registro.frecuenciaCardiaca ?? '-'}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
