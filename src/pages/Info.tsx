import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { education, experience, research, site } from '../content/profile'
import { Art, ResumeLinks, SkillGroups } from '../components/ui'
import { config } from '../lib/config'
import { getLens, published, read } from '../lib/model'
import { useInteractive } from '../app/useInteractive'

type Page = 'experience' | 'research' | 'about' | 'contact' | 'missing'
const internshipProject = published.find(project => project.slug === 'privasimu')
function Intro({ title, children }: { title: string; children: string }) {
  return <div className="page-intro"><Link className="breadcrumb" to="/">Home</Link><h1>{title}</h1><p>{children}</p></div>
}
export function Missing() {
  return <><Intro title="Page not found">The page may have moved or the link may be out of date.</Intro><div className="hero-actions"><Link className="button primary" to="/projects">Browse work</Link><Link className="button secondary" to="/">Go home</Link></div></>
}
export default function Info({ page }: { page: Page }) {
  const [message, setMessage] = useState('')
  const { hash } = useLocation()
  const interactive = useInteractive()
  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(hash.slice(1))
    target?.scrollIntoView()
    target?.focus({ preventScroll: true })
  }, [hash, page])
  if (page === 'missing') return <Missing/>
  if (page === 'experience') return <>
    <Intro title="Experience">Technical development, customer-facing work, teaching and student leadership.</Intro>
    <div className="reading timeline">{['Employment', 'Teaching', 'Leadership'].map(group => <section key={group} id={group.toLowerCase()} tabIndex={-1}>
      <h2>{group}</h2>{experience.filter(item => item.group === group).map(item => <article className="panel timeline-item" key={item.title}>
        <p className="eyebrow">{item.date}{item.location && ' · ' + item.location}</p><h3>{item.title}</h3><p className="muted">{item.organisation}</p><p>{item.description}</p>
        {item.organisation === 'PRIVASIMU' && internshipProject && <>
          {internshipProject.thumbnail && <figure className="experience-media"><Art project={internshipProject}/><figcaption>{internshipProject.thumbnail.caption}</figcaption></figure>}
          <Link className="text-link" to="/projects/privasimu">Read the case study</Link>
        </>}
      </article>)}</section>)}</div>
  </>
  if (page === 'research') return <>
    <Intro title="Research & education">My academic work explores AI privacy, ethics and social media engagement.</Intro>
    <section className="reading"><h2>Papers and presentations</h2>
      {research.map(item => <article className="panel timeline-item" key={item.title}>
        <h3>{item.title}</h3>
        {item.authors && <p className="muted">{item.authors}</p>}
        {(item.venue || item.year) && <p className="muted">{[item.venue, item.year].filter(Boolean).join(' · ')}</p>}
        <p>{item.summary}</p>
        {item.link && <a className="text-link" href={item.link.url}>{item.link.label}</a>}
      </article>)}
    </section>
    <section className="section reading"><h2>Academic projects</h2><Link className="text-link" to="/projects/ai-privacy">Does AI Invade Your Privacy?</Link></section>
    <section className="section reading" id="education" tabIndex={-1}><h2>Education</h2>{education.map(item => <article className="panel timeline-item" key={item.organisation}><p className="eyebrow">{item.date}</p><h3>{item.title}</h3><p>{item.organisation}{item.note && ' · ' + item.note}</p></article>)}</section>
    <section className="section reading"><h2>Certification</h2><p>AWS Academy Graduate · Generative AI Foundations · Nov 2025</p></section>
  </>
  if (page === 'about') return <>
    <Intro title="About Almira">{site.intro}</Intro>
    <section className="reading case-body"><h2>How I approach product work</h2><p>I start with the person using the system and the decision they need to make. My internship gave me practice communicating technical details to different audiences, and teaching helped me break unfamiliar ideas into steps people can try for themselves.</p>
      <h2>Education across three countries</h2><p>I began with an engineering foundation year at the University of Twente, pursued computer science at BINUS University International and continued through a double-degree programme at the University of Wollongong. I’m fluent in English and Indonesian.</p></section>
    <section className="section"><h2>Skills by capability</h2><SkillGroups/></section>
    <Link className="button primary" to="/contact">{config.resumes.length ? 'Contact & résumé' : 'Contact details'}</Link>
  </>
  return <>
    <Intro title="Contact">Almira Rana · Wollongong, NSW, Australia</Intro>
    <div className="two-up">
      <section className="panel feature-panel"><h2>Get in touch</h2>
        {config.email ? <><p><a href={'mailto:' + config.email}>{config.email}</a></p><button className="button secondary" onClick={async () => {
          try { await navigator.clipboard.writeText(config.email); setMessage('Email address copied.') }
          catch { setMessage('Could not copy. Select the address to copy it manually.') }
        }}>Copy email address</button><p role="status">{message}</p></> : <p className="muted">Public contact details are currently unavailable.</p>}
        {config.socials.length > 0 && <ul>{config.socials.map(link => <li key={link.url}><a href={link.url}>{link.label}</a></li>)}</ul>}
      </section>
      <section className="panel feature-panel" id="resume" tabIndex={-1}><h2>Résumé</h2><ResumeLinks lens={interactive ? getLens(read('ar-lens')) : undefined}/>
        <Link className="text-link" to="/experience">View experience</Link>
      </section>
    </div>
  </>
}
