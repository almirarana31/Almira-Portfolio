import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { X } from 'lucide-react'
import { read, save } from '../lib/model'

export function Mascot({ desk = false, accessory = false }: { desk?: boolean; accessory?: boolean }) {
  const [hidden, setHidden] = useState(false)
  const [reaction, setReaction] = useState(false)
  const [hasAccessory, setHasAccessory] = useState(false)
  const eyes = useRef<SVGGElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  useEffect(() => {
    setHidden(read('mascot-hidden') === 'true')
    setHasAccessory(read('mascot-star') === 'true')
  }, [])
  useEffect(() => {
    if (hidden) return
    const pointer = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    function follow(event: PointerEvent) {
      if (!pointer.matches || !eyes.current || !button.current || event.pointerType !== 'mouse') return
      const box = button.current.getBoundingClientRect()
      const dx = Math.max(-3, Math.min(3, (event.clientX - box.left - box.width / 2) / 45))
      const dy = Math.max(-2, Math.min(2, (event.clientY - box.top - box.height / 2) / 55))
      eyes.current.setAttribute('transform', 'translate(' + dx + ' ' + dy + ')')
    }
    window.addEventListener('pointermove', follow, { passive: true })
    return () => window.removeEventListener('pointermove', follow)
  }, [hidden])
  function changeVisibility(next: boolean) {
    save('mascot-hidden', String(next))
    setHidden(next)
    requestAnimationFrame(() => (next ? toggle.current : button.current)?.focus())
  }
  const [path, recommendation] = pathname.startsWith('/projects') ? ['/projects/desktop-pet','Pocket Companion app'] : ['/projects/animal-parks','Animal Parks']
  const message = reaction ? 'A little inspiration for your next click.' : desk ? 'Hi, I’m Pip! Pick something on the desk.' : pathname === '/research' ? 'Curiosity makes good notes.' : pathname === '/experience' ? 'Every little step counts.' : 'Hello again!'
  if (hidden) return <button ref={toggle} type="button" className={'mascot-show ' + (desk ? 'desk-mascot' : '')} onClick={() => changeVisibility(false)}>Show Pip</button>
  return <aside className={'mascot ' + (desk ? 'desk-mascot' : 'footer-mascot')} aria-label="Pip, portfolio mascot">
    <div className="mascot-bubble"><p aria-live="polite">{message}</p>{reaction && <Link to={path}>{recommendation}</Link>}</div>
    <div className="mascot-controls">
      <button ref={button} className="mascot-face" type="button" aria-label="Say hello to Pip" aria-pressed={reaction} onClick={() => setReaction(!reaction)}>
        <svg viewBox="0 0 100 96" aria-hidden="true" fill="none">
          <path d="M16 53c0-14 6-28 16-34-3-19 5-23 15-8l4 8 7-1c5-18 15-19 16 1v9c12 7 18 18 18 30 0 22-16 29-40 29-24 0-38-10-36-34Z" fill="#cde8b5" stroke="#302b3d" strokeWidth="3"/>
          <path d="M29 64h7m35 0h7" stroke="#e787a2" strokeWidth="5" strokeLinecap="round"/>
          <g ref={eyes} fill="#302b3d">{reaction ? <path d="M34 55q5-9 10 0m17 0q5-9 10 0" fill="none" stroke="#302b3d" strokeWidth="3" strokeLinecap="round"/> : <><ellipse cx="39" cy="53" rx="3" ry="5"/><ellipse cx="66" cy="53" rx="3" ry="5"/></>}</g>
          <path d={reaction ? 'M46 63q7 16 15 0Z' : 'M45 65q7 7 14 0'} stroke="#302b3d" strokeWidth="2.4" strokeLinecap="round" fill={reaction ? '#302b3d' : 'none'}/>
          {(accessory || hasAccessory) && <path d="m80 9 4 9 10 2-7 7 1 10-9-5-9 4 2-10-7-7 10-1z" fill="#ffe59a" stroke="#302b3d" strokeWidth="2"/>}
        </svg>
      </button>
      <button className="mascot-dismiss" type="button" aria-label="Hide Pip" onClick={() => changeVisibility(true)}><X size={15} aria-hidden="true"/></button>
    </div>
  </aside>
}
