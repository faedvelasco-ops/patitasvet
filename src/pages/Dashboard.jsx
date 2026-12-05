import { Link } from 'react-router-dom'
import { useVet } from '../context/VetContext'
import { services } from '../data/seed'
import { Badge, PageHeader, PetAvatar, StatCard } from '../components/ui'
import { formatDate, today } from '../utils/dates'
import { daysLeftText, vaccineStatus } from '../utils/vaccines'

export default function Dashboard() {
  const { pets, appointments, vaccines } = useVet()
  const t = today()
  const petById = Object.fromEntries(pets.map((p) => [p.id, p]))

  const todays = appointments
    .filter((a) => a.date === t && a.status === 'Programada')
    .sort((a, b) => a.time.localeCompare(b.time))
  const upcoming = appointments
    .filter((a) => a.date > t && a.status === 'Programada')
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    .slice(0, 4)
  const alerts = vaccines
    .filter((v) => vaccineStatus(v) !== 'Al día')
    .sort((a, b) => a.nextDate.localeCompare(b.nextDate))

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Panel de la clínica</p>
          <h1>¡Hola! Hoy es {formatDate(t)}</h1>
          <p>Administra a tus pacientes, agenda citas y lleva el control de sus vacunas en un solo lugar.</p>
        </div>
        <div className="hero-actions">
          <Link to="/citas/nueva" className="btn btn-light">📅 Agendar cita</Link>
          <Link to="/mascotas/nueva" className="btn btn-ghost-light">➕ Registrar mascota</Link>
        </div>
      </section>

      <div className="stats">
        <StatCard icon="🐾" label="Mascotas registradas" value={pets.length} to="/mascotas" />
        <StatCard icon="📅" label="Citas para hoy" value={todays.length} to="/citas" tone="blue" />
        <StatCard icon="⚠️" label="Vacunas por atender" value={alerts.length} to="/vacunas" tone="amber" />
        <StatCard icon="🩺" label="Servicios disponibles" value={services.length} to="/servicios" tone="violet" />
      </div>

      <div className="grid-2">
        <section className="card">
          <PageHeader title="Agenda de hoy" action={<Link to="/citas" className="link">Ver todas</Link>} />
          {todays.length === 0 ? (
            <p className="muted">No hay citas programadas para hoy.</p>
          ) : (
            <ul className="list">
              {todays.map((a) => (
                <AppointmentRow key={a.id} a={a} pet={petById[a.petId]} />
              ))}
            </ul>
          )}
          {upcoming.length > 0 && (
            <>
              <h3 className="subhead">Próximos días</h3>
              <ul className="list">
                {upcoming.map((a) => (
                  <AppointmentRow key={a.id} a={a} pet={petById[a.petId]} showDate />
                ))}
              </ul>
            </>
          )}
        </section>

        <section className="card">
          <PageHeader title="Alertas de vacunación" action={<Link to="/vacunas" className="link">Ver cartilla</Link>} />
          {alerts.length === 0 ? (
            <p className="muted">Todas las vacunas están al día. 🎉</p>
          ) : (
            <ul className="list">
              {alerts.map((v) => {
                const pet = petById[v.petId]
                return (
                  <li key={v.id}>
                    <Link to={`/mascotas/${v.petId}`} className="list-row">
                      <PetAvatar species={pet?.species} size="sm" />
                      <div className="grow">
                        <strong>{pet?.name}</strong> · {v.name}
                        <div className="muted small">Próxima dosis {daysLeftText(v.nextDate)}</div>
                      </div>
                      <Badge>{vaccineStatus(v)}</Badge>
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </div>
    </>
  )
}

function AppointmentRow({ a, pet, showDate }) {
  const service = services.find((s) => s.id === a.serviceId)
  return (
    <li>
      <Link to={`/mascotas/${a.petId}`} className="list-row">
        <span className="time-pill">{a.time}</span>
        <div className="grow">
          <strong>{pet?.name ?? 'Mascota'}</strong> · {service?.name}
          <div className="muted small">
            {showDate ? `${formatDate(a.date)} · ` : ''}{a.vet}
          </div>
        </div>
        <PetAvatar species={pet?.species} size="sm" />
      </Link>
    </li>
  )
}
