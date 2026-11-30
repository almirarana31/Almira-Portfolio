import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { RotateCcw, Sparkle, Star } from 'lucide-react'
import { DeskArt } from './DeskArt'
import { Mascot } from './Mascot'
import { read, save } from '../lib/model'

const deskLinks = [
  { kind: 'laptop', title: 'Software', to: '/projects?category=Software' },
  { kind: 'notebook', title: 'Research', to: '/research' },
  { kind: 'folder', title: 'Experience', to: '/experience' },
  { kind: 'controller', title: 'Games', to: '/projects?category=Game+Development' },
] as const
const origin = { x: 0, y: 0 }

export function Workspace() {
  const [offset, setOffset] = useState(origin)
  const [dragging, setDragging] = useState(false)
  const [coffee, setCoffee] = useState(false)
  const [accessory, setAccessory] = useState(false)
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null)
  const moved = useRef(false)
  useEffect(() => { setAccessory(read('mascot-star') === 'true') }, [])
  function move(x: number, y: number) {
    setOffset({ x: Math.min(42, Math.max(-42, x)), y: Math.min(25, Math.max(-25, y)) })
  }
  function onMove(event: PointerEvent<HTMLButtonElement>) {
    if (!drag.current) return
    if (Math.abs(event.clientX - drag.current.x) + Math.abs(event.clientY - drag.current.y) < 3) return
    moved.current = true
    move(drag.current.left + event.clientX - drag.current.x, drag.current.top + event.clientY - drag.current.y)
  }
  function endDrag() {
    drag.current = null
    setDragging(false)
  }
  function uncover() {
    setCoffee(!coffee)
    if (!accessory) { setAccessory(true); save('mascot-star', 'true') }
  }
  return <section className="workspace-shell" aria-label="Interactive workspace">
    <div className="workspace" onPointerMove={event => {
    if (event.pointerType !== 'mouse' || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--desk-x', ((event.clientX - box.left) / box.width * 8 - 4) + 'px')
    event.currentTarget.style.setProperty('--desk-y', ((event.clientY - box.top) / box.height * 8 - 4) + 'px')
  }} onPointerLeave={event => {
    event.currentTarget.style.removeProperty('--desk-x')
    event.currentTarget.style.removeProperty('--desk-y')
  }}>
    <div className="desk-shape" aria-hidden="true"/>
    <span className="desk-note">Pick something to explore <span aria-hidden="true">↴</span></span>
    <Sparkle className="desk-spark desk-spark-a" aria-hidden="true"/><Sparkle className="desk-spark desk-spark-b" aria-hidden="true"/>
    {deskLinks.map(item => <Link className={'desk-object desk-' + item.kind} key={item.kind} to={item.to}>
      <DeskArt kind={item.kind}/><span>{item.title}</span>
    </Link>)}
    <button className="desk-object desk-coffee" type="button" aria-pressed={coffee} onClick={uncover}><DeskArt kind="coffee"/><span>Coffee break</span></button>
    <div className="sticker-controls">
      <button type="button" className="desk-sticker" data-dragging={dragging} aria-label="Move star sticker with arrow keys or drag" style={{ translate: offset.x + 'px ' + offset.y + 'px' }}
        onClick={() => {
          if (!moved.current) move(offset.x === 42 ? 0 : offset.x + 12, offset.y)
          moved.current = false
        }}
        onPointerDown={event => {
          moved.current = false
          if (event.button !== 0 || event.pointerType === 'touch') return
          event.currentTarget.setPointerCapture(event.pointerId)
          drag.current = { x: event.clientX, y: event.clientY, left: offset.x, top: offset.y }
          setDragging(true)
        }} onPointerMove={onMove} onPointerUp={endDrag} onLostPointerCapture={endDrag}
        onKeyDown={event => {
          const steps: Record<string, [number,number]> = { ArrowLeft: [-12,0], ArrowRight: [12,0], ArrowUp: [0,-12], ArrowDown: [0,12] }
          const step = steps[event.key]
          if (step) { event.preventDefault(); move(offset.x + step[0], offset.y + step[1]) }
        }}><Star size={29} fill="currentColor" aria-hidden="true"/></button>
      <button type="button" aria-label="Reset star sticker" className="sticker-reset" onClick={() => setOffset(origin)}><RotateCcw size={15} aria-hidden="true"/></button>
    </div>
    <Mascot desk accessory={accessory}/>
    </div>
    {(coffee || offset.x === 42) && <p className="coffee-message" aria-live="polite">{coffee ? 'Coffee acquired. Pip found a star!' : 'A little corner of the internet, made with care.'}</p>}
  </section>
}
