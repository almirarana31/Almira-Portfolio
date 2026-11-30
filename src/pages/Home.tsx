import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, GraduationCap, MapPin, Microscope } from 'lucide-react'
import { experience, research, site } from '../content/profile'
import { ProjectCard, SkillGroups } from '../components/ui'
import { Workspace } from '../components/Workspace'
import { getLens, lenses, published, rank, read, save, type Lens } from '../lib/model'
import { useInteractive } from '../app/useInteractive'

export default function Home() {
  const [params, setParams] = useSearchParams()
  const [stored, setStored] = useState(() => getLens(read('ar-lens')) ?? 'product')
  const lens = useInteractive() ? getLens(params.get('lens')) ?? stored : 'product'
  function choose(next: Lens) {
    save('ar-lens', next); setStored(next)
    setParams(current => { const nextParams = new URLSearchParams(current); nextParams.set('lens', next); return nextParams }, { preventScrollReset: true })
  }
  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow identity"><span aria-hidden="true"/> Almira Rana</p>
        <h1>Curiosity turned into <em>creation.</em></h1>
        <p className="hero-intro">Hi, I’m Almira — a developer, creative technologist and product-focused problem solver exploring software, AI and interactive experiences.</p>
        <div className="hero-actions"><a href="#selected-work" className="button primary" onPointerMove={event => {
          if (event.pointerType !== 'mouse' || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
          const rect = event.currentTarget.getBoundingClientRect()
          event.currentTarget.style.setProperty('--pull-x', ((event.clientX - rect.left - rect.width / 2) * .07) + 'px')
          event.currentTarget.style.setProperty('--pull-y', ((event.clientY - rect.top - rect.height / 2) * .13) + 'px')
        }} onPointerLeave={event => {
          event.currentTarget.style.removeProperty('--pull-x')
          event.currentTarget.style.removeProperty('--pull-y')
        }}>Explore my work <ArrowDown size={17} aria-hidden="true"/></a>
          <Link className="button secondary" to="/quick-view#resume">View résumé</Link>
        </div>
        <span className="location"><MapPin size={17} aria-hidden="true"/>{site.location}</span>
      </div>
      <Workspace/>
    </section>
    <section className="credibility" aria-label="Career highlights">
      <Link to="/research#education"><GraduationCap aria-hidden="true"/><span><strong>3.9 GPA</strong><small>BINUS University International</small></span></Link>
      <Link to="/research"><Microscope aria-hidden="true"/><span><strong>Research presentations</strong><small>ICoICT 2025 &amp; EECSI 2026</small></span></Link>
      <Link to="/experience"><BriefcaseBusiness aria-hidden="true"/><span><strong>Enterprise IT internship</strong><small>Development &amp; documentation</small></span></Link>
    </section>
    <section className="section" id="selected-work" tabIndex={-1}>
      <div className="section-head"><h2>Selected work</h2><Link className="text-link" to="/projects">Browse all work <ArrowUpRight size={18} aria-hidden="true"/></Link></div>
      <div className="lens-bar">
        <div><h3>Career lens</h3><p>Bring the projects most relevant to you to the top.</p></div>
        <div className="pills" role="group" aria-label="Career lens">
          {lenses.map(option => <button key={option.id} type="button" className="pill" aria-pressed={lens === option.id} onClick={() => choose(option.id)}>{option.name}</button>)}
        </div>
      </div>
      <div className="project-grid editorial">{rank(published.filter(project => project.featured), lens).map(project => <ProjectCard key={project.slug} project={project}/>)}</div>
    </section>
    <section className="section two-up home-notes" aria-label="Experience and research highlights">
      <article className="panel feature-panel"><p className="eyebrow">Experience</p><h2>{experience[0].title}</h2><p className="muted">{experience[0].organisation} · {experience[0].date}</p><p>{experience[0].description}</p><Link className="text-link" to="/experience">View experience <ArrowUpRight size={18} aria-hidden="true"/></Link></article>
      <article className="panel feature-panel"><p className="eyebrow">Research</p><h2>Ethics and AI privacy</h2><p>{research[0].title}</p><Link className="text-link" to="/research">View research <ArrowUpRight size={18} aria-hidden="true"/></Link></article>
    </section>
    <section className="section" id="skills"><h2>Skills in practice</h2><SkillGroups lens={lens}/></section>
    <section className="section contact-banner"><h2>Let’s connect</h2><Link to="/contact" className="button primary">Contact details <ArrowUpRight size={18} aria-hidden="true"/></Link></section>
  </>
}
