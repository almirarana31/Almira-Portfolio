import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { Shell } from './app/App'
import Work from './pages/Work'
import CaseStudy from './pages/CaseStudy'
import Info from './pages/Info'

export { metadata, publicRoutes } from './app/routes'

export function render(url: string) {
  return renderToString(<StaticRouter location={url}><Shell pages={{ Work, CaseStudy, Info }}/></StaticRouter>)
}
