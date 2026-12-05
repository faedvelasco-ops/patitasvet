import { daysBetween, today } from './dates'

// Una vacuna está "Vencida" si su próxima dosis ya pasó,
// "Por vencer" si faltan 30 días o menos, y "Al día" en otro caso.
export const WARNING_DAYS = 30

export function vaccineStatus(vaccine) {
  const left = daysBetween(today(), vaccine.nextDate)
  if (left < 0) return 'Vencida'
  if (left <= WARNING_DAYS) return 'Por vencer'
  return 'Al día'
}

export function daysLeftText(nextDate) {
  const left = daysBetween(today(), nextDate)
  if (left === 0) return 'vence hoy'
  if (left < 0) return `venció hace ${-left} ${-left === 1 ? 'día' : 'días'}`
  return `en ${left} ${left === 1 ? 'día' : 'días'}`
}
