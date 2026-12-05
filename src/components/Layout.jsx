import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'

const NAV = [
  { to: '/', label: 'Inicio', icon: '🏠', end: true },
  { to: '/mascotas', label: 'Mascotas', icon: '🐾' },
  { to: '/citas', label: 'Citas', icon: '📅' },
  { to: '/vacunas', label: 'Vacunas', icon: '💉' },
  { to: '/servicios', label: 'Servicios', icon: '🩺' },
]

export default function Layout() {
  const { pathname } = useLocation()

  // Al cambiar de pantalla se regresa al inicio de la página.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-logo" aria-hidden="true">🐾</span>
          <div>
            <strong>PatitasVet</strong>
            <small>Clínica veterinaria</small>
          </div>
        </div>
        <nav className="side-nav" aria-label="Navegación principal">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}>
              <span aria-hidden="true">{item.icon}</span> {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="main">
        <header className="mobile-header">
          <span className="brand-logo" aria-hidden="true">🐾</span>
          <strong>PatitasVet</strong>
        </header>
        <main className="content">
          <Outlet />
        </main>
        <Footer />
      </div>

      <nav className="bottom-nav" aria-label="Navegación inferior">
        {NAV.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end}>
            <span aria-hidden="true">{item.icon}</span>
            <small>{item.label}</small>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
