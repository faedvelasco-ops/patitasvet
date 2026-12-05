// Componentes visuales reutilizables en varias pantallas.
import { Link } from 'react-router-dom'
import { SPECIES_EMOJI } from '../data/seed'
import { ageFrom } from '../utils/dates'

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="page-header">
      <div>
        <h1>{title}</h1>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function StatCard({ icon, label, value, to, tone = 'teal' }) {
  const body = (
    <>
      <span className={`stat-icon tone-${tone}`} aria-hidden="true">{icon}</span>
      <div>
        <strong className="stat-value">{value}</strong>
        <span className="stat-label">{label}</span>
      </div>
    </>
  )
  return to ? <Link className="card stat-card" to={to}>{body}</Link> : <div className="card stat-card">{body}</div>
}

const STATUS_TONE = {
  Programada: 'blue',
  Completada: 'green',
  Cancelada: 'gray',
  Vencida: 'red',
  'Por vencer': 'amber',
  'Al día': 'green',
}

export function Badge({ children }) {
  return <span className={`badge tone-${STATUS_TONE[children] ?? 'gray'}`}>{children}</span>
}

export function PetAvatar({ species, size = 'md' }) {
  return <span className={`avatar avatar-${size}`} aria-hidden="true">{SPECIES_EMOJI[species] ?? '🐾'}</span>
}

export function PetCard({ pet }) {
  return (
    <Link to={`/mascotas/${pet.id}`} className="card pet-card">
      <PetAvatar species={pet.species} />
      <div className="pet-card-body">
        <strong>{pet.name}</strong>
        <span className="muted">{pet.species} · {pet.breed || 'Sin raza'}</span>
        <span className="muted small">{ageFrom(pet.birthDate)} · Dueño: {pet.owner}</span>
      </div>
      <span className="chevron" aria-hidden="true">›</span>
    </Link>
  )
}

export function EmptyState({ icon = '🐾', title, children }) {
  return (
    <div className="empty">
      <span aria-hidden="true">{icon}</span>
      <strong>{title}</strong>
      {children}
    </div>
  )
}

export function Field({ label, error, children, hint }) {
  return (
    <label className={`field ${error ? 'has-error' : ''}`}>
      <span className="field-label">{label}</span>
      {children}
      {error ? <span className="field-error">{error}</span> : hint && <span className="field-hint">{hint}</span>}
    </label>
  )
}
