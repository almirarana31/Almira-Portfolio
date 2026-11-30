import { defineConfig } from 'vite'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { projects } from './src/content/projects.ts'

const published = projects.filter(item => item.published)
const routes = new Set(['/', '/projects', '/about', '/contact', '/experience', '/research', '/quick-view', ...published.map(project => '/projects/' + project.slug)])

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), tailwind(), {
    name: 'portfolio-routing',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const path = (req.url ?? '').split('?')[0]
        if (path.startsWith('/') && !path.includes('.') && !path.startsWith('/@')) req.url = '/index.html'
        next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = (req.url ?? '/').split('?')[0].replace(/\/+$/, '') || '/'
        if (path.includes('.') || path === '/') return next()
        if (routes.has(path)) {
          req.url = path + '.html'
          return next()
        }
        try {
          const page = await readFile(resolve(server.config.root, server.config.build.outDir, '404.html'))
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
          res.end(page)
        } catch (error) { next(error) }
      })
    },
  }],
  define: { __PUBLIC_PROJECTS__: JSON.stringify(published) },
})
