import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' = relative Pfade, damit die Seite auf GitHub Pages
// auch unter https://<name>.github.io/<repo>/ funktioniert.
export default defineConfig({
  plugins: [react()],
  base: './',
})
