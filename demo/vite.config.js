import { defineConfig } from 'vite'

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  build: { chunkSizeWarningLimit: 1000 },
})
