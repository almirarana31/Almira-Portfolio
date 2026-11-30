import { site } from '../content/profile'
import { published } from '../lib/model'
import { config } from '../lib/config'

export const navigation = [['/', 'Home'], ['/projects', 'Work'], ['/experience', 'Experience'], ['/research', 'Research'], ['/about', 'About'], ['/contact', 'Contact'], ['/quick-view', 'Quick View']]
const descriptions = new Map([
  ['/', site.intro], ['/projects', 'Explore academic research, enterprise IT experience and personal software projects by Almira Rana.'],
  ['/experience', 'Technical, customer-facing, teaching and leadership experience.'],
  ['/research', 'AI privacy research, education and credentials.'],
  ['/about', 'Learn about Almira Rana and her approach to product development.'],
  ['/contact', 'Contact and résumé availability for Almira Rana.'],
  ['/quick-view', 'A concise overview of Almira Rana’s projects, skills, experience, education and résumé.'],
])
export const publicRoutes = [...navigation.map(([path]) => path), ...published.map(project => '/projects/' + project.slug)]
export const cleanPath = (pathname: string) => pathname.replace(/\/+$/, '') || '/'
export const isPublicPath = (pathname: string) => publicRoutes.includes(cleanPath(pathname))
export function metadata(pathname: string) {
  const path = cleanPath(pathname)
  const project = published.find(item => '/projects/' + item.slug === path)
  const label = project?.title ?? navigation.find(([route]) => route === path)?.[1] ?? 'Page not found'
  const title = path === '/' ? 'Almira Rana · Software Developer & Product-Focused Technologist' : label + ' | Almira Rana'
  const description = project?.summary ?? descriptions.get(path) ?? 'This page could not be found.'
  const canonical = config.siteUrl && isPublicPath(path) ? new URL(path, config.siteUrl).href : ''
  return { title, description, canonical, image: canonical && config.socialImage ? new URL(config.socialImage, config.siteUrl).href : '', robots: canonical ? 'index, follow' : 'noindex, follow' }
}
