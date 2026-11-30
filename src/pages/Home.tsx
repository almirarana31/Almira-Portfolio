import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { LazyMotion, domAnimation, m } from 'motion/react'
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, GraduationCap, MapPin, Microscope } from 'lucide-react'
import { experience, research, site } from '../content/profile'
import { ProjectCard, SkillGroups } from '../components/ui'
import { config } from '../lib/config'
import { getLens, lenses, published, rank, read, save, type Lens } from '../lib/model'
import { useInteractive } from '../app/useInteractive'

export default function Home() {
  const [params, setParams] = useSearchParams()
  const [stored, setStored] = useState(() => getLens(read('ar-lens')) ?? 'product')
  const lens = useInteractive() ? getLens(params.get('lens')) ?? stored : 'product'
  function choose(next: Lens) {
    save('ar-lens', next); setStored(next)
    setParams(current => { const nextParams = new URLSearchParams(current); nextParams.set('lens', next); return nextParams })
  }
  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow identity"><span/> ALMIRA RANA <span className="identity-rule"/></p>
        <p className="hero-role">{site.role}</p>
        <h1>Where technology<br className="hero-break"/> meets <em>creativity.</em></h1>
        <p className="hero-intro">{site.intro}</p>
        <div className="hero-actions"><a href="#selected-work" className="button primary">Explore my work <ArrowDown size={17} aria-hidden="true"/></a>
          {config.resumes.length > 0 && <Link className="button secondary" to="/contact#resume">View résumé</Link>}
          <span className="location"><MapPin size={17} aria-hidden="true"/>{site.location}</span>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-art-grid"/><div className="cross cross-tl">+</div><div className="cross cross-tr">+</div><div className="cross cross-bl">+</div><div className="cross cross-br">+</div>
        <LazyMotion features={domAnimation} strict><m.div className="monogram" initial={{ opacity: 0.8 }} animate={{ opacity: 1 }} transition={{ duration: .24 }}>
          <svg viewBox="0 0 340 320" fill="none">
            <defs><pattern id="lines" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5 5 0" stroke="#d8c9f4" strokeOpacity=".25"/></pattern></defs>
            <circle cx="170" cy="160" r="116" fill="url(#lines)" stroke="#d8c9f4" strokeOpacity=".40"/>
            <circle cx="170" cy="160" r="90" stroke="#d8c9f4" strokeOpacity=".45"/>
            <ellipse cx="170" cy="160" rx="151" ry="61" transform="rotate(-36 170 160)" stroke="#cbb7ef"/>
            <ellipse cx="170" cy="160" rx="151" ry="61" transform="rotate(36 170 160)" stroke="#cbb7ef" strokeOpacity=".62"/>
            <path d="M170 15v290M25 160h290" stroke="#d8c9f4" strokeOpacity=".37" strokeDasharray="4 5"/>
            <text x="170" y="187" textAnchor="middle" fill="#f7eeff" fontSize="98" fontWeight="650" letterSpacing="-9">AR</text>
            <circle cx="280" cy="76" r="8" fill="#f1b395"/><circle cx="70" cy="235" r="5" fill="#c5dbbc"/><circle cx="255" cy="232" r="4" fill="#efe0fc"/>
          </svg>
        </m.div></LazyMotion>
      </div>
    </section>
    <section className="credibility" aria-label="Career highlights">
      <Link to="/research#education"><GraduationCap aria-hidden="true"/><span><strong>3.9 GPA</strong><small>BINUS University International</small></span></Link>
      <Link to="/research"><Microscope aria-hidden="true"/><span><strong>Research presentations</strong><small>ICoICT 2025 &amp; EECSI 2026</small></span></Link>
      <Link to="/experience"><BriefcaseBusiness aria-hidden="true"/><span><strong>Enterprise IT internship</strong><small>Development &amp; documentation</small></span></Link>
    </section>
    <section className="section" id="selected-work" tabIndex={-1}>
      <div className="section-head"><div><p className="eyebrow">PORTFOLIO</p><h2>Selected work</h2></div><Link className="text-link" to="/projects">Browse all work <ArrowUpRight size={18} aria-hidden="true"/></Link></div>
      <div className="lens-bar">
        <div><h3>Career lens</h3><p>Prioritise relevant projects and skills. All work stays visible.</p></div>
        <div className="pills" role="group" aria-label="Career lens">
          {lenses.map(option => <button key={option.id} type="button" className="pill" aria-pressed={lens === option.id} onClick={() => choose(option.id)}>{option.name}</button>)}
        </div>
      </div>
      {lens === 'game' && <p className="lens-note">Explore <Link to="/experience#teaching">game development tutoring</Link> in Experience.</p>}
      <div className="project-grid">{rank(published.filter(project => project.featured), lens).map(project => <ProjectCard key={project.slug} project={project}/>)}</div>
    </section>
    <section className="section two-up" aria-label="Experience and research highlights">
      <article className="panel feature-panel"><p className="eyebrow">EXPERIENCE</p><h2>{experience[0].title}</h2><p className="muted">{experience[0].organisation} · {experience[0].date}</p><p>{experience[0].description}</p><Link className="text-link" to="/experience">View experience <ArrowUpRight size={18} aria-hidden="true"/></Link></article>
      <article className="panel feature-panel"><p className="eyebrow">RESEARCH</p><h2>Ethics and AI privacy</h2><p>{research[0].title}</p><Link className="text-link" to="/research">View research <ArrowUpRight size={18} aria-hidden="true"/></Link></article>
    </section>
    <section className="section"><h2>Skills by capability</h2><SkillGroups lens={lens}/></section>
    <section className="section contact-banner"><h2>Let’s connect</h2><Link to="/contact" className="button primary">Contact details <ArrowUpRight size={18} aria-hidden="true"/></Link></section>
  </>
}
