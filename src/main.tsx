import { createRoot, hydrateRoot } from 'react-dom/client'
import { lazy } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Shell } from './app/App'
import './styles/global.css'
import './styles/studio.css'

const root = document.getElementById('root')!
const pages = {
  Work: lazy(() => import('./pages/Work')),
  CaseStudy: lazy(() => import('./pages/CaseStudy')),
  Info: lazy(() => import('./pages/Info')),
}
const app = <BrowserRouter><Shell pages={pages}/></BrowserRouter>
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
