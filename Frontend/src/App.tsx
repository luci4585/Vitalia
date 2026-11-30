import { useState } from 'react'
import Menu from './Components/Menu/Menu'
import type { Seccion } from './Components/Menu/Menu'
import SeccionAlergias from './Components/SeccionAlergias/SeccionAlergias'
import SeccionAntecedentes from './Components/SeccionAntecedentes/SeccionAntecedentes'
import SeccionConsultas from './Components/SeccionConsultas/SeccionConsultas'
import SeccionEstudios from './Components/SeccionEstudios/SeccionEstudios'
import SeccionInicio from './Components/SeccionInicio/SeccionInicio'
import SeccionMedicamentos from './Components/SeccionMedicamentos/SeccionMedicamentos'
import SeccionPerfil from './Components/SeccionPerfil/SeccionPerfil'
import SeccionRegistros from './Components/SeccionRegistros/SeccionRegistros'
import SeccionVacunas from './Components/SeccionVacunas/SeccionVacunas'

// Componente raíz: muestra el menú y la sección elegida.
// No usamos React Router: un simple estado alcanza para las secciones.
export default function App() {
  const [seccionActiva, setSeccionActiva] = useState<Seccion>('inicio')

  return (
    <div className="app">
      <h1 className="titulo-app">Vitalia</h1>
      <Menu seccionActiva={seccionActiva} onCambiarSeccion={setSeccionActiva} />

      {seccionActiva === 'inicio' && <SeccionInicio />}
      {seccionActiva === 'perfil' && <SeccionPerfil />}
      {seccionActiva === 'antecedentes' && <SeccionAntecedentes />}
      {seccionActiva === 'alergias' && <SeccionAlergias />}
      {seccionActiva === 'medicamentos' && <SeccionMedicamentos />}
      {seccionActiva === 'consultas' && <SeccionConsultas />}
      {seccionActiva === 'estudios' && <SeccionEstudios />}
      {seccionActiva === 'vacunas' && <SeccionVacunas />}
      {seccionActiva === 'registros' && <SeccionRegistros />}
    </div>
  )
}
