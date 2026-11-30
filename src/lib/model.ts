import { categories, type Project } from '../content/project-schema'

declare const __PUBLIC_PROJECTS__: Project[]

export const lenses = [
  { id: 'all', name: 'All work', category: '' },
  { id: 'product', name: 'IT & Product', category: 'IT & Product' },
  { id: 'software', name: 'Software', category: 'Software' },
  { id: 'ai', name: 'AI & Research', category: 'AI & Research' },
  { id: 'game', name: 'Game Development', category: 'Game Development' },
] as const
export type Lens = typeof lenses[number]['id']
export const published = __PUBLIC_PROJECTS__
export const getLens = (value: string | null) => lenses.find(lens => lens.id === value)?.id
export const read = (key: string) => { try { return typeof window === 'undefined' ? null : window.localStorage.getItem(key) } catch { return null } }
export const save = (key: string, value: string) => { try { window.localStorage.setItem(key, value) } catch { /* private browsing */ } }
export const themes = ['system', 'light', 'dark'] as const
export type Theme = typeof themes[number]
export function themeValue(value: string | null): Theme {
  return themes.find(theme => theme === value) ?? 'system'
}
export function filterProjects(query: string, category: string, status: string) {
  const words = query.toLowerCase().trim().split(/\s+/)
  return published.filter(project => {
    const text = [project.title, project.summary, ...project.technologies].join(' ').toLowerCase()
    return words.every(word => text.includes(word)) &&
      (!category || project.categories.some(item => item === category)) &&
      (!status || project.status === status)
  })
}
export function rank(projects: Project[], lens: Lens) {
  const category = lenses.find(item => item.id === lens)?.category
  const score = (project: Project) => category ? project.categories.some(item => item === category) ?
    10 - project.categories.findIndex(item => item === category) : 0 : 0
  return [...projects].sort((a, b) => score(b) - score(a))
}
export function validCategory(value: string | null) {
  return categories.find(category => category === value) ?? ''
}
