import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { VetProvider } from './context/VetContext'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <VetProvider>
        <App />
      </VetProvider>
    </HashRouter>
  </StrictMode>,
)
