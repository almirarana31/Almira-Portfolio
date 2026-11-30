import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { projects } from './src/content/projects.ts'

export default defineConfig({
  plugins: [react()],
  define: { __PUBLIC_PROJECTS__: JSON.stringify(projects.filter(item => item.published)) },
  test: { include: ['tests/unit/**/*.test.{ts,tsx}'] },
})
