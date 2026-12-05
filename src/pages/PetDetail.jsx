import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useVet } from '../context/VetContext'
import { services } from '../data/seed'
import { Badge, EmptyState, Field, PetAvatar } from '../components/ui'
import { addDays, ageFrom, formatDate, today } from '../utils/dates'
import { daysLeftText, vaccineStatus } from '../utils/vaccines'

export default function PetDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { pets, appointments, vaccines, deletePet, addVaccine } = useVet()
  const pet = pets.find((p) => p.id === id)
  const [showVaccineForm, setShowVaccineForm] = useState(false)

  if (!pet) {
    return (
      <EmptyState title="Mascota no encontrada">
        <Link to="/mascotas" className="btn">Volver a mascotas</Link>
      </EmptyState>
    )
  }

  const history = appointments
    .filter((a) => a.petId === id)
    .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))
  const petVaccines = vaccines
    .filter((v) => v.petId === id)
    .sort((a, b) => a.nextDate.localeCompare(b.nextDate))

  function handleDelete() {
    if (window.confirm(`¿Eliminar a ${pet.name} y todo su historial?`)) {
      deletePet(pet.id)
      navigate('/mascotas')
    }
  }

  return (
    <>
      <Link to="/mascotas" className="back">‹ Mascotas</Link>

      <section className="card profile">
        <PetAvatar species={pet.species} size="lg" />
        <div className="grow">
          <h1>{pet.name}</h1>
          <p className="muted">{pet.species} · {pet.breed || 'Sin raza'} · {pet.sex}</p>
          <dl className="facts">
            <div><dt>Edad</dt><dd>{ageFrom(pet.birthDate)}</dd></div>
            <div><dt>Peso</dt><dd>{pet.weight} kg</dd></div>
            <div><dt>Dueño</dt><dd>{pet.owner}</dd></div>
            <div><dt>Teléfono</dt><dd>{pet.phone}</dd></div>
          </dl>
          {pet.notes && <p className="note">📝 {pet.notes}</p>}
        </div>
        <div className="profile-actions">
          <Link to={`/citas/nueva?mascota=${pet.id}`} className="btn">📅 Agendar cita</Link>
          <Link to={`/mascotas/${pet.id}/editar`} className="btn btn-outline">✏️ Editar</Link>
          <button type="button" className="btn btn-danger" onClick={handleDelete}>Eliminar</button>
        </div>
      </section>

      <div className="grid-2">
        <section className="card">
          <div className="page-header">
            <h2>Cartilla de vacunación</h2>
            <button type="button" className="btn btn-small" onClick={() => setShowVaccineForm((s) => !s)}>
              {showVaccineForm ? 'Cerrar' : '➕ Registrar vacuna'}
            </button>
          </div>
          {showVaccineForm && (
            <VaccineForm
              onSave={(v) => {
                addVaccine({ ...v, petId: pet.id })
                setShowVaccineForm(false)
              }}
            />
          )}
          {petVaccines.length === 0 ? (
            <p className="muted">Sin vacunas registradas.</p>
          ) : (
            <ul className="list">
              {petVaccines.map((v) => (
                <li key={v.id} className="list-row">
                  <span aria-hidden="true">💉</span>
                  <div className="grow">
                    <strong>{v.name}</strong>
                    <div className="muted small">
                      Aplicada: {formatDate(v.appliedDate)} · Próxima: {formatDate(v.nextDate)} ({daysLeftText(v.nextDate)})
                    </div>
                  </div>
                  <Badge>{vaccineStatus(v)}</Badge>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <h2>Historial de citas</h2>
          {history.length === 0 ? (
            <p className="muted">Todavía no tiene citas.</p>
          ) : (
            <ul className="list">
              {history.map((a) => {
                const service = services.find((s) => s.id === a.serviceId)
                return (
                  <li key={a.id} className="list-row">
                    <span aria-hidden="true">{service?.icon}</span>
                    <div className="grow">
                      <strong>{service?.name}</strong>
                      <div className="muted small">{formatDate(a.date)} · {a.time} · {a.vet}</div>
                      {a.reason && <div className="small">{a.reason}</div>}
                    </div>
                    <Badge>{a.status}</Badge>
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

function VaccineForm({ onSave }) {
  const [form, setForm] = useState({ name: '', appliedDate: today(), nextDate: addDays(today(), 365) })
  const [error, setError] = useState('')

  function submit(e) {
    e.preventDefault()
    if (!form.name.trim()) return setError('Escribe el nombre de la vacuna.')
    if (form.nextDate <= form.appliedDate) return setError('La próxima dosis debe ser posterior a la aplicación.')
    onSave({ ...form, name: form.name.trim() })
  }

  return (
    <form className="inline-form" onSubmit={submit} noValidate>
      <Field label="Vacuna" error={error}>
        <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ej. Antirrábica" />
      </Field>
      <div className="row">
        <Field label="Aplicada">
          <input type="date" className="input" value={form.appliedDate} onChange={(e) => setForm({ ...form, appliedDate: e.target.value })} />
        </Field>
        <Field label="Próxima dosis">
          <input type="date" className="input" value={form.nextDate} onChange={(e) => setForm({ ...form, nextDate: e.target.value })} />
        </Field>
      </div>
      <button type="submit" className="btn btn-small">Guardar vacuna</button>
    </form>
  )
}
