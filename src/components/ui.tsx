import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, FileText, Folder, Github, Layers3, LockKeyhole, Ticket, X } from 'lucide-react'
import type { Media, Project } from '../content/project-schema'
import { config } from '../lib/config'
import { skills } from '../content/profile'
import { lenses, type Lens } from '../lib/model'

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

export function ProjectCard({ project, heading: Title = 'h3' }: { project: Project; heading?: 'h2' | 'h3' }) {
  const repository = project.links.find(link => link.kind === 'repo')
  return <article className="project-card">
    <Art project={project} />
    <div className="project-info">
      <p className="eyebrow project-kind">{project.type}{project.status && project.status !== 'Concept' ? ' · ' + project.status : ''}</p>
      <Title><Link to={'/projects/' + project.slug}>{project.title}<ArrowUpRight aria-hidden="true" size={19}/></Link></Title>
      <p>{project.summary}</p>
      <div className="tags">{project.categories.map(category => <span key={category}>{category}</span>)}</div>
      {repository && <a className="text-link project-repo" href={repository.url} aria-label={project.title + ' on GitHub'}><Github size={17} aria-hidden="true"/> GitHub</a>}
    </div>
  </article>
}

export function ResumeLinks({ lens }: { lens?: Lens }) {
  if (!config.resumes.length) return <p className="muted">A public résumé is currently unavailable.</p>
  return <ul className="resume-list">{[...config.resumes].sort((a,b) => Number(b.lens === lens) - Number(a.lens === lens)).map(resume =>
    <li key={resume.src}><a className="button secondary" href={resume.src} download><FileText size={18} aria-hidden="true"/>{resume.label} · PDF · {resume.size}</a></li>)}</ul>
}

export function SkillGroups({ lens = 'all' }: { lens?: Lens }) {
  const category = lenses.find(item => item.id === lens)?.category
  return <div className="skill-grid">{[...skills].sort((a,b) => Number(b.title === category) - Number(a.title === category)).map(skill =>
    <article className={'panel skill' + (skill.title === category ? ' highlighted' : '')} key={skill.title}>
      <h3>{skill.title}</h3><ul>{skill.items.map(item => <li key={item}>{item}</li>)}</ul>
    </article>)}</div>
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
