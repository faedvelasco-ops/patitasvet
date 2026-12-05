import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useVet } from '../context/VetContext'
import { SPECIES } from '../data/seed'
import { EmptyState, PageHeader, PetCard } from '../components/ui'

export default function Pets() {
  const { pets } = useVet()
  const [query, setQuery] = useState('')
  const [species, setSpecies] = useState('Todas')

  const q = query.trim().toLowerCase()
  const filtered = pets
    .filter((p) => species === 'Todas' || p.species === species)
    .filter((p) => !q || [p.name, p.owner, p.breed].some((f) => f?.toLowerCase().includes(q)))
    .sort((a, b) => a.name.localeCompare(b.name))

  return (
    <>
      <PageHeader
        title="Mascotas"
        subtitle={`${pets.length} pacientes registrados`}
        action={<Link to="/mascotas/nueva" className="btn">➕ Registrar mascota</Link>}
      />

      <div className="toolbar">
        <input
          type="search"
          className="input"
          placeholder="Buscar por nombre, dueño o raza…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Buscar mascota"
        />
        <div className="chips" role="group" aria-label="Filtrar por especie">
          {['Todas', ...SPECIES].map((s) => (
            <button
              key={s}
              type="button"
              className={`chip ${species === s ? 'active' : ''}`}
              onClick={() => setSpecies(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No se encontraron mascotas">
          <p className="muted">Prueba con otra búsqueda o registra una mascota nueva.</p>
        </EmptyState>
      ) : (
        <div className="pet-grid">
          {filtered.map((pet) => <PetCard key={pet.id} pet={pet} />)}
        </div>
      )}
    </>
  )
}
