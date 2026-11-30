import { DeskArt, type DeskObject } from './DeskArt'
import type { Category } from '../content/project-schema'

const destinations: { category: Category; name: string; art: DeskObject }[] = [
  { category: 'Software', name: 'Software Studio', art: 'laptop' },
  { category: 'IT & Product', name: 'Product Lab', art: 'folder' },
  { category: 'AI & Research', name: 'AI Research Centre', art: 'notebook' },
  { category: 'Game Development', name: 'Game Arcade', art: 'controller' },
]

export function Universe({ category, select }: { category: string; select: (category: Category) => void }) {
  return <section className="universe" aria-label="Project universe">
    <svg aria-hidden="true" className="map-trail" viewBox="0 0 800 300" preserveAspectRatio="none"><path d="M12 122C110 15 173 265 299 173S473 58 525 168s166 52 256-79" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="6 10" strokeLinecap="round"/></svg>
    {destinations.map(({ category: value, name, art }) => <button key={value} type="button" className={'destination destination-' + art} aria-pressed={value === category} onClick={() => select(value)}>
      <DeskArt kind={art}/><span>{name}</span>
    </button>)}
  </section>
}
