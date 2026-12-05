import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useVet } from '../context/VetContext'
import { Badge, EmptyState, PageHeader, PetAvatar } from '../components/ui'
import { formatDate } from '../utils/dates'
import { daysLeftText, vaccineStatus, WARNING_DAYS } from '../utils/vaccines'

const FILTERS = ['Todas', 'Vencida', 'Por vencer', 'Al día']

export default function Vaccines() {
  const { vaccines, pets } = useVet()
  const [filter, setFilter] = useState('Todas')
  const petById = Object.fromEntries(pets.map((p) => [p.id, p]))

  const withStatus = vaccines.map((v) => ({ ...v, status: vaccineStatus(v) }))
  const counts = Object.fromEntries(FILTERS.slice(1).map((f) => [f, withStatus.filter((v) => v.status === f).length]))
  const list = withStatus
    .filter((v) => filter === 'Todas' || v.status === filter)
    .sort((a, b) => a.nextDate.localeCompare(b.nextDate))

  return (
    <>
      <PageHeader
        title="Control de vacunas"
        subtitle={`Se avisa cuando la próxima dosis está a ${WARNING_DAYS} días o menos.`}
      />

      <div className="summary">
        <div className="summary-item tone-red"><strong>{counts.Vencida}</strong> Vencidas</div>
        <div className="summary-item tone-amber"><strong>{counts['Por vencer']}</strong> Por vencer</div>
        <div className="summary-item tone-green"><strong>{counts['Al día']}</strong> Al día</div>
      </div>

      <div className="chips" role="group" aria-label="Filtrar por estado">
        {FILTERS.map((f) => (
          <button key={f} type="button" className={`chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      {list.length === 0 ? (
        <EmptyState icon="💉" title="Sin vacunas en esta categoría" />
      ) : (
        <div className="card table-card">
          <table className="table">
            <thead>
              <tr><th>Mascota</th><th>Vacuna</th><th>Aplicada</th><th>Próxima dosis</th><th>Estado</th><th></th></tr>
            </thead>
            <tbody>
              {list.map((v) => {
                const pet = petById[v.petId]
                return (
                  <tr key={v.id}>
                    <td data-label="Mascota"><span className="cell-pet"><PetAvatar species={pet?.species} size="sm" /> {pet?.name}</span></td>
                    <td data-label="Vacuna">{v.name}</td>
                    <td data-label="Aplicada">{formatDate(v.appliedDate)}</td>
                    <td data-label="Próxima"><span>{formatDate(v.nextDate)} <span className="muted small">({daysLeftText(v.nextDate)})</span></span></td>
                    <td data-label="Estado"><Badge>{v.status}</Badge></td>
                    <td>
                      {v.status !== 'Al día' && (
                        <Link className="btn btn-small" to={`/citas/nueva?mascota=${v.petId}&servicio=vacunacion`}>Agendar</Link>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
