import './Menu.css'

// Las secciones de la aplicación.
export type Seccion =
  | 'inicio'
  | 'perfil'
  | 'antecedentes'
  | 'alergias'
  | 'medicamentos'
  | 'consultas'
  | 'estudios'
  | 'vacunas'
  | 'registros'

interface PropsMenu {
  seccionActiva: Seccion
  onCambiarSeccion: (seccion: Seccion) => void
}

// Barra superior con un botón por sección. El estado vive en App.tsx.
export default function Menu({ seccionActiva, onCambiarSeccion }: PropsMenu) {
  const opciones: { valor: Seccion; texto: string }[] = [
    { valor: 'inicio', texto: 'Inicio' },
    { valor: 'perfil', texto: 'Mi perfil' },
    { valor: 'antecedentes', texto: 'Antecedentes' },
    { valor: 'alergias', texto: 'Alergias' },
    { valor: 'medicamentos', texto: 'Medicamentos' },
    { valor: 'consultas', texto: 'Consultas' },
    { valor: 'estudios', texto: 'Estudios' },
    { valor: 'vacunas', texto: 'Vacunas' },
    { valor: 'registros', texto: 'Signos vitales' },
  ]

  return (
    <nav className="menu">
      {opciones.map((opcion) => (
        <button
          key={opcion.valor}
          type="button"
          className={opcion.valor === seccionActiva ? 'menu-boton activo' : 'menu-boton'}
          onClick={() => onCambiarSeccion(opcion.valor)}
        >
          {opcion.texto}
        </button>
      ))}
    </nav>
  )
}
