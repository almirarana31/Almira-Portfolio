import { Suspense, useEffect, useRef, useState, type ComponentProps, type ComponentType, type KeyboardEvent } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Menu, X, SunMoon } from 'lucide-react'
import Home from '../pages/Home'
import { config } from '../lib/config'
import { read, save, themeValue, type Theme } from '../lib/model'
import { isPublicPath, navigation, metadata } from './routes'
import { Bloom } from '../components/DeskArt'
import { Mascot } from '../components/Mascot'

type Pages = { Work: ComponentType; CaseStudy: ComponentType; Info: ComponentType<ComponentProps<typeof import('../pages/Info').default>> }

export function Shell({ pages }: { pages: Pages }) {
  const { Work, CaseStudy, Info } = pages
  const [theme, setTheme] = useState<Theme>('system')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const nav = useRef<HTMLElement>(null)
  const main = useRef<HTMLElement>(null)
  const initial = useRef(true)
  const { pathname, hash } = useLocation()
  useEffect(() => { setTheme(themeValue(read('ar-theme'))) }, [])
  useEffect(() => { if (menuOpen) nav.current?.querySelector('a')?.focus() }, [menuOpen])
  useEffect(() => {
    const { title, description, canonical, image, robots } = metadata(pathname)
    document.title = title
    const old = document.querySelector('link[rel=canonical]')
    old?.remove()
    if (canonical) {
      const link = document.createElement('link')
      link.rel = 'canonical'; link.href = canonical; document.head.append(link)
    }
    for (const [key, value] of Object.entries({ description, 'og:title': title, 'og:description': description, 'og:url': canonical, 'og:image': image })) {
      const attribute = key.startsWith('og:') ? 'property' : 'name'
      const previous = document.querySelector('meta[' + attribute + '="' + key + '"]')
      previous?.remove()
      if (value) {
        const meta = document.createElement('meta')
        meta.setAttribute(attribute, key); meta.content = value; document.head.append(meta)
      }
    }
    document.querySelector('meta[name=robots]')?.setAttribute('content', robots)
    if (!initial.current && !hash) { window.scrollTo(0, 0); main.current?.focus({ preventScroll: true }) }
    initial.current = false
  }, [pathname, hash])
  function escape(event: KeyboardEvent) {
    if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus() }
  }
  function chooseTheme(value: string) {
    const preference = themeValue(value)
    document.documentElement.dataset.theme = preference
    save('ar-theme', preference)
    setTheme(preference)
  }
  return <>
    <a href="#main" className="skip">Skip to content</a>
    <header className="site-header" onKeyDown={escape}>
      <div className="header-inner wrap">
        <Link className="wordmark" to="/" aria-label="Almira Rana home" onClick={() => setMenuOpen(false)}><Bloom/><span>Almira Rana</span></Link>
        <nav ref={nav} aria-label="Main navigation" id="site-nav" className={menuOpen ? 'nav open' : 'nav'}>
          {navigation.map(([path, label]) => <NavLink className={path === '/quick-view' ? 'quick-nav' : undefined} end={path === '/' || !isPublicPath(pathname)} key={path} to={path} onClick={() => { setMenuOpen(false); main.current?.focus({ preventScroll: true }) }}>{label}</NavLink>)}
        </nav>
        <div className="header-actions">
          <label className="theme"><SunMoon size={17} aria-hidden="true"/><select aria-label="Theme" value={theme} onChange={event => chooseTheme(event.target.value)}>
            <option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option>
          </select></label>
          {config.resumes.length > 0 && <Link className="header-resume button secondary" to="/contact#resume">Résumé</Link>}
          <button className="menu-toggle icon-button" aria-controls="site-nav" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} ref={menuButton} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>
    <main id="main" className="wrap" ref={main} tabIndex={-1}>
      <Suspense fallback={<p role="status">Loading page…</p>}>
        <div className="route-content" key={pathname}><Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/projects" element={<Work/>}/>
          <Route path="/projects/:slug" element={<CaseStudy/>}/>
          <Route path="/experience" element={<Info page="experience"/>}/>
          <Route path="/research" element={<Info page="research"/>}/>
          <Route path="/about" element={<Info page="about"/>}/>
          <Route path="/contact" element={<Info page="contact"/>}/>
          <Route path="/quick-view" element={<Info page="quick-view"/>}/>
          <Route path="*" element={<Info page="missing"/>}/>
        </Routes></div>
      </Suspense>
    </main>
    <footer><div className="wrap footer-inner">
      <p><Link to="/" className="wordmark" aria-label="Almira Rana home"><Bloom size={19}/><span>Almira Rana</span></Link> <span suppressHydrationWarning>© {new Date().getFullYear()}</span></p>
      {pathname !== '/' && pathname !== '/quick-view' && <Mascot key={pathname}/>}
      <div>{config.socials.map(link => <a key={link.url} href={link.url}>{link.label}</a>)}<Link to="/contact">Contact</Link></div>
    </div></footer>
  </>
}
