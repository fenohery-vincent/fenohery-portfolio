import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './', // lets the site work on GitHub Pages
  plugins: [react()],
})
