// Datos de ejemplo con los que arranca la aplicación.
// Las fechas se calculan a partir del día actual para que siempre haya
// citas próximas y vacunas por vencer al abrir la app.
import { addDays, today } from '../utils/dates'

export const SPECIES = ['Perro', 'Gato', 'Ave', 'Conejo', 'Otro']

export const SPECIES_EMOJI = {
  Perro: '🐶',
  Gato: '🐱',
  Ave: '🐦',
  Conejo: '🐰',
  Otro: '🐾',
}

export const services = [
  {
    id: 'consulta',
    name: 'Consulta general',
    icon: '🩺',
    price: 350,
    duration: 30,
    description: 'Revisión completa: peso, temperatura, piel, oídos, dientes y corazón.',
  },
  {
    id: 'vacunacion',
    name: 'Vacunación',
    icon: '💉',
    price: 280,
    duration: 20,
    description: 'Aplicación de vacunas con registro en la cartilla de la mascota.',
  },
  {
    id: 'desparasitacion',
    name: 'Desparasitación',
    icon: '💊',
    price: 180,
    duration: 15,
    description: 'Tratamiento interno y externo según el peso y la especie.',
  },
  {
    id: 'estetica',
    name: 'Estética y baño',
    icon: '🛁',
    price: 300,
    duration: 60,
    description: 'Baño, corte de uñas, limpieza de oídos y corte de pelo.',
  },
  {
    id: 'cirugia',
    name: 'Esterilización',
    icon: '🏥',
    price: 1800,
    duration: 120,
    description: 'Cirugía programada con valoración previa y seguimiento.',
  },
  {
    id: 'dental',
    name: 'Limpieza dental',
    icon: '🦷',
    price: 900,
    duration: 45,
    description: 'Eliminación de sarro y revisión de encías.',
  },
]

export const VETS = ['Dra. Ana Ruiz', 'Dr. Luis Ortega', 'Dra. Sofía Méndez']

export const HOURS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30']

export function createSeedData() {
  const t = today()
  const pets = [
    { id: 'p1', name: 'Max', species: 'Perro', breed: 'Labrador', sex: 'Macho', birthDate: addDays(t, -1460), weight: 28.5, owner: 'Carlos Hernández', phone: '33 1234 5678', notes: 'Alérgico al pollo.' },
    { id: 'p2', name: 'Luna', species: 'Gato', breed: 'Siamés', sex: 'Hembra', birthDate: addDays(t, -730), weight: 4.2, owner: 'María López', phone: '33 2345 6789', notes: '' },
    { id: 'p3', name: 'Rocky', species: 'Perro', breed: 'Bulldog francés', sex: 'Macho', birthDate: addDays(t, -400), weight: 11.8, owner: 'Jorge Ramírez', phone: '33 3456 7890', notes: 'Se pone nervioso en la estética.' },
    { id: 'p4', name: 'Kiwi', species: 'Ave', breed: 'Periquito', sex: 'Hembra', birthDate: addDays(t, -300), weight: 0.04, owner: 'Fernanda Torres', phone: '33 4567 8901', notes: '' },
    { id: 'p5', name: 'Copito', species: 'Conejo', breed: 'Cabeza de león', sex: 'Macho', birthDate: addDays(t, -540), weight: 1.6, owner: 'Diego Castro', phone: '33 5678 9012', notes: '' },
    { id: 'p6', name: 'Michi', species: 'Gato', breed: 'Doméstico', sex: 'Macho', birthDate: addDays(t, -150), weight: 2.1, owner: 'María López', phone: '33 2345 6789', notes: 'Rescatado.' },
  ]

  const appointments = [
    { id: 'a1', petId: 'p1', serviceId: 'consulta', date: t, time: '10:00', vet: VETS[0], reason: 'Revisión de alergia', status: 'Programada' },
    { id: 'a2', petId: 'p2', serviceId: 'vacunacion', date: t, time: '12:30', vet: VETS[1], reason: 'Refuerzo de triple felina', status: 'Programada' },
    { id: 'a3', petId: 'p3', serviceId: 'estetica', date: addDays(t, 1), time: '09:30', vet: VETS[2], reason: 'Baño y corte de uñas', status: 'Programada' },
    { id: 'a4', petId: 'p6', serviceId: 'desparasitacion', date: addDays(t, 3), time: '16:30', vet: VETS[0], reason: 'Primera desparasitación', status: 'Programada' },
    { id: 'a5', petId: 'p5', serviceId: 'dental', date: addDays(t, 6), time: '11:00', vet: VETS[1], reason: 'Dientes largos', status: 'Programada' },
    { id: 'a6', petId: 'p1', serviceId: 'vacunacion', date: addDays(t, -20), time: '10:30', vet: VETS[0], reason: 'Vacuna antirrábica', status: 'Completada' },
    { id: 'a7', petId: 'p4', serviceId: 'consulta', date: addDays(t, -9), time: '17:00', vet: VETS[2], reason: 'Revisión de plumaje', status: 'Completada' },
    { id: 'a8', petId: 'p3', serviceId: 'consulta', date: addDays(t, -4), time: '18:00', vet: VETS[1], reason: 'Tos', status: 'Cancelada' },
  ]

  const vaccines = [
    { id: 'v1', petId: 'p1', name: 'Antirrábica', appliedDate: addDays(t, -20), nextDate: addDays(t, 345) },
    { id: 'v2', petId: 'p1', name: 'Séxtuple canina', appliedDate: addDays(t, -355), nextDate: addDays(t, 10) },
    { id: 'v3', petId: 'p2', name: 'Triple felina', appliedDate: addDays(t, -370), nextDate: addDays(t, -5) },
    { id: 'v4', petId: 'p3', name: 'Séxtuple canina', appliedDate: addDays(t, -60), nextDate: addDays(t, 305) },
    { id: 'v5', petId: 'p3', name: 'Antirrábica', appliedDate: addDays(t, -350), nextDate: addDays(t, 15) },
    { id: 'v6', petId: 'p6', name: 'Triple felina (1.ª dosis)', appliedDate: addDays(t, -25), nextDate: addDays(t, 2) },
    { id: 'v7', petId: 'p5', name: 'Mixomatosis', appliedDate: addDays(t, -200), nextDate: addDays(t, 165) },
  ]

  return { pets, appointments, vaccines }
}
