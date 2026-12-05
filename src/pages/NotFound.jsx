import { Link } from 'react-router-dom'
import { EmptyState } from '../components/ui'

export default function NotFound() {
  return (
    <EmptyState icon="🔍" title="Página no encontrada">
      <Link to="/" className="btn">Ir al inicio</Link>
    </EmptyState>
  )
}
