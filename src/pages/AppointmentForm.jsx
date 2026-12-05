// Formulario para agendar una cita. Solo muestra los horarios que siguen libres
// para el veterinario y el día elegidos, así no se pueden empalmar citas.
import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useVet } from '../context/VetContext'
import { HOURS, services, VETS } from '../data/seed'
import { EmptyState, Field, PageHeader } from '../components/ui'
import { formatDate, today } from '../utils/dates'

export default function AppointmentForm() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { pets, appointments, addAppointment } = useVet()
  const preselected = params.get('mascota')

  const [form, setForm] = useState({
    petId: pets.some((p) => p.id === preselected) ? preselected : '',
    serviceId: params.get('servicio') ?? 'consulta',
    vet: VETS[0],
    date: today(),
    time: '',
    reason: '',
  })
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(null)

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value, ...(key === 'date' || key === 'vet' ? { time: '' } : {}) })

  const taken = new Set(
    appointments
      .filter((a) => a.status === 'Programada' && a.date === form.date && a.vet === form.vet)
      .map((a) => a.time),
  )
  const nowTime = new Date().toTimeString().slice(0, 5)
  const isPast = (h) => form.date === today() && h <= nowTime

  function handleSubmit(e) {
    e.preventDefault()
    const found = {}
    if (!form.petId) found.petId = 'Elige la mascota.'
    if (!form.date || form.date < today()) found.date = 'Elige una fecha de hoy en adelante.'
    if (!form.time) found.time = 'Elige un horario disponible.'
    else if (taken.has(form.time) || isPast(form.time)) found.time = 'Ese horario ya no está disponible.'
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setSaved(addAppointment({ ...form, reason: form.reason.trim() }))
  }

  if (pets.length === 0) {
    return (
      <EmptyState title="Primero registra una mascota">
        <Link to="/mascotas/nueva" className="btn">Registrar mascota</Link>
      </EmptyState>
    )
  }

  if (saved) {
    const pet = pets.find((p) => p.id === saved.petId)
    const service = services.find((s) => s.id === saved.serviceId)
    return (
      <div className="card success">
        <span className="success-icon" aria-hidden="true">✅</span>
        <h1>¡Cita agendada!</h1>
        <p><strong>{pet?.name}</strong> · {service?.name}</p>
        <p className="muted">{formatDate(saved.date)} a las {saved.time} con {saved.vet}</p>
        <div className="form-actions center">
          <button type="button" className="btn btn-outline" onClick={() => { setSaved(null); setForm({ ...form, time: '', reason: '' }) }}>Agendar otra</button>
          <button type="button" className="btn" onClick={() => navigate('/citas')}>Ver mis citas</button>
        </div>
      </div>
    )
  }

  const service = services.find((s) => s.id === form.serviceId)

  return (
    <>
      <Link to="/citas" className="back">‹ Citas</Link>
      <PageHeader title="Agendar cita" subtitle="Elige la mascota, el servicio y un horario libre." />
      <form className="card form" onSubmit={handleSubmit} noValidate>
        <div className="row">
          <Field label="Mascota *" error={errors.petId}>
            <select className="input" value={form.petId} onChange={set('petId')}>
              <option value="">Selecciona…</option>
              {[...pets].sort((a, b) => a.name.localeCompare(b.name)).map((p) => (
                <option key={p.id} value={p.id}>{p.name} ({p.species}) · {p.owner}</option>
              ))}
            </select>
          </Field>
          <Field label="Servicio *" hint={service ? `$${service.price} MXN · ${service.duration} min` : ''}>
            <select className="input" value={form.serviceId} onChange={set('serviceId')}>
              {services.map((s) => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
            </select>
          </Field>
        </div>
        <div className="row">
          <Field label="Veterinario *">
            <select className="input" value={form.vet} onChange={set('vet')}>
              {VETS.map((v) => <option key={v}>{v}</option>)}
            </select>
          </Field>
          <Field label="Fecha *" error={errors.date}>
            <input type="date" className="input" value={form.date} min={today()} onChange={set('date')} />
          </Field>
        </div>

        <Field label="Horario *" error={errors.time}>
          <div className="slots" role="radiogroup" aria-label="Horarios">
            {HOURS.map((h) => {
              const disabled = taken.has(h) || isPast(h)
              return (
                <button
                  key={h}
                  type="button"
                  role="radio"
                  aria-checked={form.time === h}
                  disabled={disabled}
                  className={`slot ${form.time === h ? 'active' : ''}`}
                  onClick={() => setForm({ ...form, time: h })}
                  title={disabled ? 'No disponible' : 'Disponible'}
                >
                  {h}
                </button>
              )
            })}
          </div>
        </Field>

        <Field label="Motivo de la cita">
          <textarea className="input" rows="2" value={form.reason} onChange={set('reason')} placeholder="Ej. Revisión anual, vómito, corte de uñas…" />
        </Field>

        <div className="form-actions">
          <Link to="/citas" className="btn btn-outline">Cancelar</Link>
          <button type="submit" className="btn">Confirmar cita</button>
        </div>
      </form>
    </>
  )
}
