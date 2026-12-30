import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Using relative base path ensures compatibility across GitHub Pages, Vercel, and Netlify.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
})
