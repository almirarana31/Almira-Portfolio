// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Gallery } from '../../src/components/ui'

afterEach(cleanup)
it('opens captioned media and restores focus after dismissal', () => {
  const show = vi.fn()
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { configurable: true, value: show })
  render(<Gallery media={[{ src: '/test-only.webp', alt: 'Test illustration', caption: 'Test caption', width: 640, height: 400 }]}/>)
  const trigger = screen.getByRole('button', { name: 'Enlarge: Test illustration' })
  fireEvent.click(trigger)
  expect(show).toHaveBeenCalledOnce()
  expect(screen.getAllByText('Test caption')).toHaveLength(2)
  fireEvent(screen.getByRole('dialog', { hidden: true }), new Event('close'))
  expect(document.activeElement).toBe(trigger)
})
