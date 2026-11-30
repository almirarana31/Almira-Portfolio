// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, expect, it, vi } from 'vitest'
import Info from '../../src/pages/Info'

vi.mock('../../src/lib/config', () => ({
  config: {
    siteUrl: '', socialImage: '', email: 'portfolio@example.test', socials: [],
    resumes: [
      { label: 'General résumé', src: '/resumes/general.pdf', size: '80 KB' },
      { label: 'Research résumé', src: '/resumes/research.pdf', size: '95 KB', lens: 'ai' },
    ],
  },
}))

afterEach(() => { cleanup(); window.localStorage.clear() })
it('offers real mailto and download link targets, orders PDFs by lens and reports copy success or failure', async () => {
  window.localStorage.setItem('ar-lens', 'ai')
  const clipboard = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('Access denied'))
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: clipboard } })
  render(<MemoryRouter><Info page="contact"/></MemoryRouter>)
  expect(screen.getByRole('link', { name: 'portfolio@example.test' }).getAttribute('href')).toBe('mailto:portfolio@example.test')
  const downloads = screen.getAllByRole('link', { name: /résumé · PDF/ })
  expect(downloads[0].hasAttribute('download')).toBe(true)
  expect(downloads[0].getAttribute('href')).toBe('/resumes/research.pdf')
  fireEvent.click(screen.getByRole('button', { name: 'Copy email address' }))
  await screen.findByText('Email address copied.')
  expect(clipboard).toHaveBeenCalledWith('portfolio@example.test')
  fireEvent.click(screen.getByRole('button', { name: 'Copy email address' }))
  await screen.findByText('Could not copy. Select the address to copy it manually.')
})
