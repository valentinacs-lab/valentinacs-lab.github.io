import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Sitio de usuario (valentinacs-lab.github.io) -> la base es la raíz "/".
// Si algún día mueves el sitio a un repo de proyecto (p. ej. /portfolio),
// cambia base a '/portfolio/'.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    chunkSizeWarningLimit: 900,
  },
})
