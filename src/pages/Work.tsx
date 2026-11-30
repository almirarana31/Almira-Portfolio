import { Link, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { LazyMotion, MotionConfig, domMax } from 'motion/react'
import { categories } from '../content/project-schema'
import { ProjectCard } from '../components/ui'
import { filterProjects, published, validCategory } from '../lib/model'
import { useInteractive } from '../app/useInteractive'
import { Universe } from '../components/Universe'

const statuses = [...new Set(published.flatMap(project => project.status ? [project.status] : []))]

export default function Work() {
  const [params, setParams] = useSearchParams()
  const interactive = useInteractive()
  const query = (interactive && params.get('q')) || ''
  const category = validCategory(interactive ? params.get('category') : null)
  const status = (interactive && statuses.find(item => item === params.get('status'))) || ''
  const explore = interactive && params.get('view') === 'explore'
  const matches = filterProjects(query, category, status)
  function change(key: string, value: string, replace = false) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace, preventScrollReset: true })
  }
  function clear() { setParams(explore ? { view: 'explore' } : {}, { preventScrollReset: true }) }
  return <>
    <div className="page-intro"><Link className="breadcrumb" to="/">Home</Link><h1>Work</h1><p>Here are the apps and games I’ve worked on, along with my internship and research projects.</p></div>
    <div className="view-switch" role="group" aria-label="Project view">
      <button type="button" aria-pressed={!explore} onClick={() => change('view', '')}>Gallery</button>
      <button type="button" aria-pressed={explore} onClick={() => change('view', 'explore')}>Explore mode</button>
    </div>
    {explore && <Universe category={category} select={item => change('category', item)}/>}
    <section aria-label="Filter projects">
      <div className="filters">
        <label className="search"><span>Search projects</span><span className="search-box"><Search size={18} aria-hidden="true"/><input type="search" value={query} placeholder="Try privacy or file organisation" onChange={event => change('q', event.target.value, Boolean(query && event.target.value))}/></span></label>
        <label>Status<select value={status} onChange={event => change('status', event.target.value)}><option value="">All statuses</option>{statuses.map(item => <option key={item}>{item}</option>)}</select></label>
        <button className="button secondary" type="button" disabled={!interactive || !(query || category || status)} onClick={clear}>Clear filters</button>
      </div>
      <div className="pills filter-pills" role="group" aria-label="Project categories">{['', ...categories].map(item => <button type="button" key={item} className="pill" aria-pressed={category === item} onClick={() => change('category', item)}>{item || 'All categories'}</button>)}</div>
    </section>
    <p className="result-count muted" role="status">{matches.length} {matches.length === 1 ? 'project' : 'projects'}</p>
    {matches.length ? <LazyMotion features={domMax} strict><MotionConfig reducedMotion="user"><div className="project-grid editorial">{matches.map(project => <ProjectCard key={project.slug} project={project} heading="h2" animateLayout/>)}</div></MotionConfig></LazyMotion> :
      <div className="panel empty"><h2>No matching projects</h2><p>Try a different search or clear the filters to see all projects.</p><button type="button" className="button primary" onClick={clear}>Show all projects</button></div>}
  </>
}
