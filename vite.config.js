import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' permite publicar la carpeta dist en GitHub Pages, Vercel o Netlify
// sin cambiar rutas. La navegación usa HashRouter, así que no hace falta
// configurar redirecciones en el servidor.
export default defineConfig({
  plugins: [react()],
  base: './',
})
