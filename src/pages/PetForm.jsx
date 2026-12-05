// Formulario para registrar o editar una mascota (misma pantalla para ambas acciones).
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useVet } from '../context/VetContext'
import { SPECIES } from '../data/seed'
import { Field, PageHeader } from '../components/ui'
import { today } from '../utils/dates'

const EMPTY = { name: '', species: 'Perro', breed: '', sex: 'Macho', birthDate: '', weight: '', owner: '', phone: '', notes: '' }

function validate(f) {
  const errors = {}
  if (!f.name.trim()) errors.name = 'El nombre es obligatorio.'
  if (!f.birthDate) errors.birthDate = 'Indica la fecha de nacimiento.'
  else if (f.birthDate > today()) errors.birthDate = 'La fecha no puede ser futura.'
  const w = Number(f.weight)
  if (!f.weight) errors.weight = 'Indica el peso.'
  else if (Number.isNaN(w) || w <= 0 || w > 150) errors.weight = 'Escribe un peso entre 0.01 y 150 kg.'
  if (!f.owner.trim()) errors.owner = 'El nombre del dueño es obligatorio.'
  if (!/^[\d\s+()-]{10,16}$/.test(f.phone.trim())) errors.phone = 'Escribe un teléfono de 10 dígitos.'
  return errors
}

export default function PetForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { pets, addPet, updatePet } = useVet()
  const editing = pets.find((p) => p.id === id)
  const [form, setForm] = useState(editing ? { ...editing, weight: String(editing.weight) } : EMPTY)
  const [errors, setErrors] = useState({})

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  function handleSubmit(e) {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    const clean = { ...form, name: form.name.trim(), owner: form.owner.trim(), weight: Number(form.weight) }
    if (editing) {
      updatePet(editing.id, clean)
      navigate(`/mascotas/${editing.id}`)
    } else {
      const created = addPet(clean)
      navigate(`/mascotas/${created.id}`)
    }
  }

  return (
    <>
      <Link to={editing ? `/mascotas/${editing.id}` : '/mascotas'} className="back">‹ Volver</Link>
      <PageHeader
        title={editing ? `Editar a ${editing.name}` : 'Registrar mascota'}
        subtitle="Los campos marcados con * son obligatorios."
      />
      <form className="card form" onSubmit={handleSubmit} noValidate>
        <h2 className="form-section">Datos de la mascota</h2>
        <div className="row">
          <Field label="Nombre *" error={errors.name}>
            <input className="input" value={form.name} onChange={set('name')} placeholder="Ej. Firulais" />
          </Field>
          <Field label="Especie *">
            <select className="input" value={form.species} onChange={set('species')}>
              {SPECIES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
        </div>
        <div className="row">
          <Field label="Raza">
            <input className="input" value={form.breed} onChange={set('breed')} placeholder="Ej. Mestizo" />
          </Field>
          <Field label="Sexo *">
            <select className="input" value={form.sex} onChange={set('sex')}>
              <option>Macho</option>
              <option>Hembra</option>
            </select>
          </Field>
        </div>
        <div className="row">
          <Field label="Fecha de nacimiento *" error={errors.birthDate}>
            <input type="date" className="input" value={form.birthDate} max={today()} onChange={set('birthDate')} />
          </Field>
          <Field label="Peso (kg) *" error={errors.weight}>
            <input type="number" step="0.01" min="0" className="input" value={form.weight} onChange={set('weight')} placeholder="Ej. 12.5" />
          </Field>
        </div>

        <h2 className="form-section">Datos del dueño</h2>
        <div className="row">
          <Field label="Nombre del dueño *" error={errors.owner}>
            <input className="input" value={form.owner} onChange={set('owner')} placeholder="Nombre completo" />
          </Field>
          <Field label="Teléfono *" error={errors.phone}>
            <input type="tel" className="input" value={form.phone} onChange={set('phone')} placeholder="33 1234 5678" />
          </Field>
        </div>
        <Field label="Notas médicas">
          <textarea className="input" rows="3" value={form.notes} onChange={set('notes')} placeholder="Alergias, comportamiento, cuidados especiales…" />
        </Field>

        <div className="form-actions">
          <Link to={editing ? `/mascotas/${editing.id}` : '/mascotas'} className="btn btn-outline">Cancelar</Link>
          <button type="submit" className="btn">{editing ? 'Guardar cambios' : 'Registrar mascota'}</button>
        </div>
      </form>
    </>
  )
}
