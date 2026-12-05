import { Link } from 'react-router-dom'
import { useVet } from '../context/VetContext'
import { services, VETS } from '../data/seed'
import { PageHeader } from '../components/ui'

export default function Services() {
  const { resetData } = useVet()

  function handleReset() {
    if (window.confirm('¿Restaurar los datos de ejemplo? Se perderán los cambios hechos.')) resetData()
  }

  return (
    <>
      <PageHeader title="Servicios" subtitle="Catálogo de la clínica con precios de referencia en MXN." />
      <div className="service-grid">
        {services.map((s) => (
          <article key={s.id} className="card service">
            <span className="service-icon" aria-hidden="true">{s.icon}</span>
            <h2>{s.name}</h2>
            <p className="muted">{s.description}</p>
            <div className="service-meta">
              <strong>${s.price.toLocaleString('es-MX')}</strong>
              <span className="muted small">⏱ {s.duration} min</span>
            </div>
            <Link to={`/citas/nueva?servicio=${s.id}`} className="btn btn-outline btn-block">Agendar este servicio</Link>
          </article>
        ))}
      </div>

      <div className="grid-2">
        <section className="card">
          <h2>Nuestro equipo</h2>
          <ul className="list">
            {VETS.map((v) => <li key={v} className="list-row"><span aria-hidden="true">👩‍⚕️</span> {v}</li>)}
          </ul>
        </section>
        <section className="card">
          <h2>Horario y contacto</h2>
          <p>Lunes a sábado: 9:00 a 13:00 y 16:00 a 19:00</p>
          <p className="muted">Clínica ficticia creada para el proyecto final.</p>
          <button type="button" className="btn btn-outline btn-small" onClick={handleReset}>↺ Restaurar datos de ejemplo</button>
        </section>
      </div>
    </>
  )
}
