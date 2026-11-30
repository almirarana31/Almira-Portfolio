import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { m } from 'motion/react'
import { ArrowUpRight, FileText, Folder, Github, Layers3, LockKeyhole, Ticket, X } from 'lucide-react'
import type { Media, Project } from '../content/project-schema'
import { config } from '../lib/config'
import { skills } from '../content/profile'
import { lenses, published, type Lens } from '../lib/model'
import { skillEvidence } from '../content/skill-evidence'

export function Art({ project, eager = false }: { project: Project; eager?: boolean }) {
  const Icon = { privacy: LockKeyhole, platform: Layers3, files: Folder, tickets: Ticket }[project.art]
  if (project.thumbnail) {
    const { src, alt, width, height } = project.thumbnail
    return <img className="art real" src={src} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} />
  }
  return <div className={'art art-' + project.art}>
    <div className="art-grid" aria-hidden="true" />
    <div className="orbit orbit-a" aria-hidden="true" /><div className="orbit orbit-b" aria-hidden="true" />
    <div className="motif" aria-hidden="true"><i/><i/><Icon size={62} strokeWidth={1.3}/></div>
    <span className="art-label">Illustration</span>
  </div>
}

export function ProjectCard({ project, heading: Title = 'h3', animateLayout = false }: { project: Project; heading?: 'h2' | 'h3'; animateLayout?: boolean }) {
  const repository = project.links.find(link => link.kind === 'repo')
  const Card = animateLayout ? m.article : 'article'
  const to = '/projects/' + project.slug
  const overview = project.sections[0]
  const accent = project.categories[0]
  return <Card layout={animateLayout || undefined} className="project-card" data-discipline={accent}>
    <div className="project-preview"><Art project={project} /></div>
    <div className="project-info">
      <p className="eyebrow project-kind">{project.type}{project.status && !project.type.toLowerCase().includes(project.status.toLowerCase()) ? ' · ' + project.status : ''}</p>
      <Title><Link to={to}>{project.title}<ArrowUpRight aria-hidden="true" size={19}/></Link></Title>
      <p>{project.summary}</p>
      <div className="tags">{project.categories.map(category => <span key={category}>{category}</span>)}</div>
      {repository && <a className="text-link project-repo" href={repository.url} aria-label={project.title + ' on GitHub'}><Github size={17} aria-hidden="true"/> GitHub</a>}
      {overview && <details className="project-details"><summary>Project notes</summary><p>{overview.body}</p><Link to={to}>Read case study</Link></details>}
    </div>
  </Card>
}

export function ResumeLinks({ lens }: { lens?: Lens }) {
  if (!config.resumes.length) return <p className="muted">A public résumé is currently unavailable.</p>
  return <ul className="resume-list">{[...config.resumes].sort((a,b) => Number(b.lens === lens) - Number(a.lens === lens)).map(resume =>
    <li key={resume.src}><a className="button secondary" href={resume.src} download><FileText size={18} aria-hidden="true"/>{resume.label} · PDF · {resume.size}</a></li>)}</ul>
}

export function SkillGroups({ lens = 'all' }: { lens?: Lens }) {
  const category = lenses.find(item => item.id === lens)?.category
  const [selected, setSelected] = useState('')
  const groups = [...skills].sort((a,b) => Number(b.title === category) - Number(a.title === category))
  const current = selected || groups[0].items[0]
  const evidence = skillEvidence[current]
  const project = published.find(item => item.slug === evidence?.project)
  return <div className="skill-playground">
    <div className="skill-grid">{groups.map(group =>
      <section className="skill" key={group.title} data-discipline={group.title}>
        <h3>{group.title}</h3><div className="skill-buttons">{group.items.map(item => <button key={item} type="button" aria-pressed={item === current} onClick={() => setSelected(item)}>{item}</button>)}</div>
      </section>)}</div>
    <section className="skill-evidence" aria-label="Selected skill evidence">
      <h3>{current}</h3><p aria-live="polite">{evidence?.text}</p>
      {project && <Link className="text-link" to={'/projects/' + project.slug}>{project.title} case study</Link>}
      {evidence?.experience && <Link className="text-link" to={evidence.experience}>Related experience</Link>}
    </section>
  </div>
}

export function Gallery({ media }: { media: Media[] }) {
  const [selected, setSelected] = useState<Media | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => { if (selected) dialog.current?.showModal() }, [selected])
  if (!media.length) return null
  return <section className="section" aria-label="Project gallery">
    <h2>Project gallery</h2>
    <div className="project-grid">{media.map(item => <figure key={item.src}>
      <button className="image-button" aria-label={'Enlarge: ' + item.alt} onClick={event => { trigger.current = event.currentTarget; setSelected(item) }}>
        <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy"/>
      </button><figcaption>{item.caption}</figcaption>
    </figure>)}</div>
    <dialog ref={dialog} aria-label="Enlarged project image" onClose={() => { setSelected(null); trigger.current?.focus() }}>
      <button className="icon-button dialog-close" aria-label="Close image" onClick={() => dialog.current?.close()}><X aria-hidden="true"/></button>
      {selected && <figure><img src={selected.src} alt={selected.alt} width={selected.width} height={selected.height}/><figcaption>{selected.caption}</figcaption></figure>}
    </dialog>
  </section>
}
