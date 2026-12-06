import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Week 8: Vitest runs the tests in a fake browser (jsdom)
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
  },
})
