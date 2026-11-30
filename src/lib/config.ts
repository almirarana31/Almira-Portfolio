import raw from '../../site.config.json'
export const config = raw as {
  siteUrl: string; email: string; phone: string; socialImage: string
  socials: { label: string; url: string }[]
  resumes: { label: string; src: string; size: string; lens?: string }[]
}
