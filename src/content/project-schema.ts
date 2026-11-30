export const categories = ['IT & Product', 'Software', 'AI & Research', 'Game Development', 'Creative Technology'] as const
export type Category = typeof categories[number]
export type Media = { src: string; alt: string; caption: string; width: number; height: number }
export type Video = {
  src: string; title: string; caption: string; width: number; height: number
} & ({ captions: string; transcript?: string } | { captions?: string; transcript: string })
export type Project = {
  slug: string; title: string; summary: string; categories: Category[]; type: string
  status?: 'Concept' | 'Internship' | 'Prototype' | 'Released'; featured: boolean; published: boolean
  role?: string; dateLabel?: string; updatedAt?: string; technologies: string[]
  art: 'privacy' | 'platform' | 'files' | 'tickets'
  thumbnail?: Media; media: Media[]; videos?: Video[]
  sections: { title: string; body: string }[]
  links: { label: string; url: string; kind: 'repo' | 'demo' | 'paper' | 'download' }[]
}
