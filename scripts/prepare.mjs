import { existsSync, readFileSync, realpathSync, statSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import { projects } from '../src/content/projects.ts'
import { categories } from '../src/content/project-schema.ts'
import { research } from '../src/content/profile.ts'

export function https(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password
  } catch { return false }
}
function asset(url, directory) {
  if (!new RegExp('^/' + directory + '/[a-zA-Z0-9_./-]+$').test(url) || url.includes('..')) return false
  const root = resolve('public')
  const path = resolve(root, url.slice(1))
  return path.startsWith(root + sep) && existsSync(path) &&
    realpathSync(path).startsWith(realpathSync(root) + sep) && statSync(path).isFile()
}
export function validate() {
  const config = JSON.parse(readFileSync('site.config.json', 'utf8'))
  const slugs = new Set()
  const problems = []
  const require = (condition, message) => { if (!condition) problems.push(message) }
  require(!config.siteUrl || (https(config.siteUrl) && new URL(config.siteUrl).origin === config.siteUrl.replace(/\/$/, '')), 'Set siteUrl to an HTTPS origin.')
  require(!config.email || /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(config.email), 'Invalid professional email.')
  require(!config.socialImage || asset(config.socialImage, 'images'), 'Social image must exist under public/images.')
  for (const social of config.socials) require(social.label && https(social.url), 'Invalid social link.')
  for (const paper of research) {
    require(paper.title.trim() && paper.summary.trim() && (!paper.link || (paper.link.label.trim() && https(paper.link.url))), 'Invalid research entry: ' + paper.title)
  }
  for (const resume of config.resumes) {
    require(resume.label && resume.size && resume.src.endsWith('.pdf') && asset(resume.src, 'resumes'), 'Missing or invalid résumé PDF.')
    if (asset(resume.src, 'resumes')) require(readFileSync('public' + resume.src).subarray(0, 5).toString() === '%PDF-', 'Résumé must be a PDF.')
    require(!resume.lens || ['all', 'product', 'software', 'ai', 'game'].includes(resume.lens), 'Invalid résumé lens.')
  }
  for (const item of projects) {
    const { slug } = item
    require(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && !slugs.has(slug), 'Invalid or duplicate slug: ' + slug)
    slugs.add(slug)
    require(item.title.trim() && item.summary.trim() && item.type.trim() && typeof item.published === 'boolean' && typeof item.featured === 'boolean', 'Required metadata missing: ' + slug)
    require(item.categories.length && item.categories.every(category => categories.includes(category)) && new Set(item.categories).size === item.categories.length, 'Invalid categories: ' + slug)
    require(!item.published || item.sections.length, 'Published case study needs sections: ' + slug)
    require(item.sections.every(section => section.title.trim() && section.body.trim()), 'Empty case study section: ' + slug)
    for (const link of item.links) require(link.label.trim() && (https(link.url) || (link.kind === 'download' && asset(link.url, 'downloads'))), 'Unsafe or missing link: ' + slug)
    for (const media of [item.thumbnail, ...item.media].filter(Boolean)) {
      require(asset(media.src, 'images/projects') && media.alt.trim() && media.caption.trim() && Number.isInteger(media.width) && media.width > 0 && Number.isInteger(media.height) && media.height > 0, 'Invalid project media: ' + slug)
    }
    for (const video of item.videos ?? []) {
      require(asset(video.src, 'images/projects') && /\.(?:mp4|webm)$/.test(video.src) && video.title.trim() &&
        video.caption.trim() && Number.isInteger(video.width) && video.width > 0 && Number.isInteger(video.height) && video.height > 0,
      'Invalid project video: ' + slug)
      require(video.transcript?.trim() || video.captions, 'Project video needs captions or a transcript: ' + slug)
      require(!video.captions || (video.captions.endsWith('.vtt') && asset(video.captions, 'images/projects')), 'Invalid caption file: ' + slug)
    }
  }
  if (problems.length) throw new Error(problems.join('\n'))
}
validate()
