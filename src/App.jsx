import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Pets from './pages/Pets'
import PetDetail from './pages/PetDetail'
import PetForm from './pages/PetForm'
import Appointments from './pages/Appointments'
import AppointmentForm from './pages/AppointmentForm'
import Vaccines from './pages/Vaccines'
import Services from './pages/Services'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="mascotas" element={<Pets />} />
        <Route path="mascotas/nueva" element={<PetForm />} />
        <Route path="mascotas/:id" element={<PetDetail />} />
        <Route path="mascotas/:id/editar" element={<PetForm />} />
        <Route path="citas" element={<Appointments />} />
        <Route path="citas/nueva" element={<AppointmentForm />} />
        <Route path="vacunas" element={<Vaccines />} />
        <Route path="servicios" element={<Services />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
