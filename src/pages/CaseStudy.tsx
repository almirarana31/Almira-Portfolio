import { Link, useParams } from 'react-router-dom'
import { Art, Gallery, ProjectCard } from '../components/ui'
import { published } from '../lib/model'
import { Missing } from './Info'

export default function CaseStudy() {
  const { slug } = useParams()
  const project = published.find(item => item.slug === slug)
  if (!project) return <Missing/>
  const related = published.filter(item => item !== project && item.categories.some(category => project.categories.includes(category))).slice(0, 2)
  return <>
    <div className="page-intro"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/projects">Work</Link></nav>
      <p className="eyebrow">{project.type}{project.status && project.status !== 'Concept' && ' · ' + project.status}</p>
      <h1>{project.title}</h1><p>{project.summary}</p>
      <div className="tags">{project.categories.map(category => <span key={category}>{category}</span>)}</div>
      {project.links.length > 0 && <div className="hero-actions" aria-label="Project links">{project.links.map(link => <a className="button secondary" key={link.url} href={link.url}>{link.label}</a>)}</div>}
    </div>
    <div className="case-grid" data-discipline={project.categories[0]}>
      <figure><Art project={project} eager/>{project.thumbnail && <figcaption>{project.thumbnail.caption}</figcaption>}</figure>
      <aside className="panel case-facts" aria-label="Project details"><h2>Project details</h2><dl>
        {project.role && <><dt>Role</dt><dd>{project.role}</dd></>}
        {project.dateLabel && <><dt>Timeframe</dt><dd>{project.dateLabel}</dd></>}
        <dt>Type</dt><dd>{project.type}</dd>
        {project.technologies.length > 0 && <><dt>Methods &amp; technologies</dt><dd>{project.technologies.join(' · ')}</dd></>}
      </dl></aside>
    </div>
    <div className="reading case-body">{project.sections.map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.body}</p></section>)}
    </div>
    <Gallery media={project.media}/>
    {!!project.videos?.length && <section className="section reading"><h2>Project videos</h2>
      {project.videos.map(video => <figure className="project-video" key={video.src}>
        <video aria-label={video.title} src={video.src} controls preload="none" width={video.width} height={video.height}>
          {video.captions && <track src={video.captions} kind="captions" srcLang="en" label="English" default/>}
        </video>
        <figcaption>{video.caption}</figcaption>
        {video.transcript && <details><summary>Read transcript</summary><p>{video.transcript}</p></details>}
      </figure>)}
    </section>}
    {related.length > 0 && <section className="section"><div className="section-head"><h2>Related projects</h2><Link className="text-link" to="/projects">Back to work</Link></div><div className="project-grid">{related.map(item => <ProjectCard project={item} key={item.slug}/>)}</div></section>}
    {!related.length && <Link className="text-link" to="/projects">Back to work</Link>}
  </>
}
