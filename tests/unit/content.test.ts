import { execFileSync } from 'node:child_process'
import { describe, expect, it } from 'vitest'
import { filterProjects, getLens, lenses, published, rank, themeValue, validCategory } from '../../src/lib/model'
import { metadata, publicRoutes } from '../../src/app/routes'

describe('content and discovery', () => {
  it('validates build-time metadata and linked files', () => {
    expect(() => execFileSync(process.execPath, ['scripts/prepare.mjs'])).not.toThrow()
  })
  it('combines words, category and status without duplicates', () => {
    expect(filterProjects('windows repetitive', 'Software', 'Concept').map(project => project.slug)).toEqual(['file-butler'])
    expect(filterProjects('federated learning', 'AI & Research', '').map(project => project.slug)).toEqual(['ai-privacy'])
    expect(filterProjects('nonexistent', '', '')).toEqual([])
    expect(new Set(filterProjects('', '', '').map(project => project.slug)).size).toBe(published.length)
  })
  it('keeps every project available with every lens', () => {
    for (const lens of lenses) expect(rank(published, lens.id).map(item => item.slug).sort()).toEqual(published.map(item => item.slug).sort())
    expect(rank(published, 'ai')[0].slug).toBe('ai-privacy')
    expect(rank(published, 'product')[0].slug).toBe('privasimu')
  })
  it('handles invalid URL fields', () => {
    expect(getLens('invalid')).toBeUndefined()
    expect(validCategory('Invalid')).toBe('')
    expect(getLens(new URLSearchParams('lens=software').get('lens'))).toBe('software')
  })
  it('excludes draft routes and gives unknown routes noindex metadata', () => {
    expect(publicRoutes).not.toContain('/projects/cherrypick')
    expect(metadata('/projects/cherrypick').robots).toMatch(/noindex/)
    expect(metadata('/projects/privasimu/').title).toContain('PRIVASIMU')
    expect(metadata('/constructor').title).toContain('Page not found')
  })
  it('defaults invalid preference values to system', () => {
    expect(themeValue('dark')).toBe('dark')
    expect(themeValue('light')).toBe('light')
    expect(themeValue('invalid')).toBe('system')
    expect(themeValue(null)).toBe('system')
  })
})
