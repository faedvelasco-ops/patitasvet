// Estado global de la aplicación: mascotas, citas y vacunas.
// Los datos se guardan en localStorage para que sobrevivan al recargar la página.
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { createSeedData } from '../data/seed'

const STORAGE_KEY = 'patitasvet-data-v1'
const VetContext = createContext(null)

function loadInitialData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch {
    // Si localStorage no está disponible, se usan los datos de ejemplo.
  }
  return createSeedData()
}

function newId(prefix) {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

export function VetProvider({ children }) {
  const [data, setData] = useState(loadInitialData)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      // Sin almacenamiento la app sigue funcionando durante la sesión.
    }
  }, [data])

  const actions = useMemo(() => ({
    addPet(pet) {
      const created = { ...pet, id: newId('p') }
      setData((d) => ({ ...d, pets: [...d.pets, created] }))
      return created
    },
    updatePet(id, changes) {
      setData((d) => ({ ...d, pets: d.pets.map((p) => (p.id === id ? { ...p, ...changes } : p)) }))
    },
    deletePet(id) {
      setData((d) => ({
        pets: d.pets.filter((p) => p.id !== id),
        appointments: d.appointments.filter((a) => a.petId !== id),
        vaccines: d.vaccines.filter((v) => v.petId !== id),
      }))
    },
    addAppointment(appointment) {
      const created = { ...appointment, id: newId('a'), status: 'Programada' }
      setData((d) => ({ ...d, appointments: [...d.appointments, created] }))
      return created
    },
    setAppointmentStatus(id, status) {
      setData((d) => ({
        ...d,
        appointments: d.appointments.map((a) => (a.id === id ? { ...a, status } : a)),
      }))
    },
    addVaccine(vaccine) {
      const created = { ...vaccine, id: newId('v') }
      setData((d) => ({ ...d, vaccines: [...d.vaccines, created] }))
      return created
    },
    resetData() {
      setData(createSeedData())
    },
  }), [])

  const value = useMemo(() => ({ ...data, ...actions }), [data, actions])
  return <VetContext.Provider value={value}>{children}</VetContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useVet() {
  const ctx = useContext(VetContext)
  if (!ctx) throw new Error('useVet debe usarse dentro de VetProvider')
  return ctx
}
