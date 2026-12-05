import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useVet } from '../context/VetContext'
import { services } from '../data/seed'
import { Badge, EmptyState, PageHeader, PetAvatar } from '../components/ui'
import { formatDate, today } from '../utils/dates'

const TABS = [
  { id: 'proximas', label: 'Próximas' },
  { id: 'historial', label: 'Historial' },
  { id: 'todas', label: 'Todas' },
]

export default function Appointments() {
  const { appointments, pets, setAppointmentStatus } = useVet()
  const [tab, setTab] = useState('proximas')
  const t = today()
  const petById = Object.fromEntries(pets.map((p) => [p.id, p]))

  const isUpcoming = (a) => a.status === 'Programada' && a.date >= t
  const list = appointments
    .filter((a) => (tab === 'proximas' ? isUpcoming(a) : tab === 'historial' ? !isUpcoming(a) : true))
    .sort((a, b) => {
      const ka = a.date + a.time
      const kb = b.date + b.time
      return tab === 'proximas' ? ka.localeCompare(kb) : kb.localeCompare(ka)
    })

  return (
    <>
      <PageHeader
        title="Citas"
        subtitle="Agenda de consultas y servicios"
        action={<Link to="/citas/nueva" className="btn">📅 Nueva cita</Link>}
      />

      <div className="tabs" role="tablist">
        {TABS.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={tab === x.id} className={`tab ${tab === x.id ? 'active' : ''}`} onClick={() => setTab(x.id)}>
            {x.label}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <EmptyState icon="📅" title="No hay citas en esta sección">
          <Link to="/citas/nueva" className="btn">Agendar una cita</Link>
        </EmptyState>
      ) : (
        <div className="appointment-list">
          {list.map((a) => {
            const pet = petById[a.petId]
            const service = services.find((s) => s.id === a.serviceId)
            return (
              <article key={a.id} className="card appointment">
                <div className="appointment-date">
                  <strong>{a.time}</strong>
                  <span>{a.date === t ? 'Hoy' : formatDate(a.date)}</span>
                </div>
                <PetAvatar species={pet?.species} />
                <div className="grow">
                  <Link to={`/mascotas/${a.petId}`} className="strong-link">{pet?.name ?? 'Mascota eliminada'}</Link>
                  <div>{service?.icon} {service?.name}</div>
                  <div className="muted small">{a.vet}{a.reason ? ` · ${a.reason}` : ''}</div>
                </div>
                <div className="appointment-side">
                  <Badge>{a.status}</Badge>
                  {a.status === 'Programada' && (
                    <div className="mini-actions">
                      <button type="button" className="btn btn-small" onClick={() => setAppointmentStatus(a.id, 'Completada')}>Completar</button>
                      <button type="button" className="btn btn-small btn-outline" onClick={() => setAppointmentStatus(a.id, 'Cancelada')}>Cancelar</button>
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </>
  )
}
