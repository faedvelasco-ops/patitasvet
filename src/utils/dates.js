// Utilidades de fechas. Todas las fechas se guardan como texto "AAAA-MM-DD"
// para evitar problemas de zona horaria al compararlas.

export function toISODate(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function today() {
  return toISODate(new Date())
}

export function addDays(isoDate, days) {
  const [y, m, d] = isoDate.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  date.setDate(date.getDate() + days)
  return toISODate(date)
}

export function daysBetween(fromISO, toISO) {
  const [y1, m1, d1] = fromISO.split('-').map(Number)
  const [y2, m2, d2] = toISO.split('-').map(Number)
  const ms = new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)
  return Math.round(ms / 86400000)
}

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

export function formatDate(isoDate) {
  if (!isoDate) return '—'
  const [y, m, d] = isoDate.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

export function ageFrom(birthISO) {
  if (!birthISO) return '—'
  const days = daysBetween(birthISO, today())
  if (days < 0) return '—'
  const years = Math.floor(days / 365.25)
  if (years >= 1) return `${years} ${years === 1 ? 'año' : 'años'}`
  const months = Math.max(1, Math.floor(days / 30.44))
  return `${months} ${months === 1 ? 'mes' : 'meses'}`
}
