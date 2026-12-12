import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { primaryCta } from '@/content/page'

import { App } from './App'

describe('App', (): void => {
  describe('when the portfolio loads', (): void => {
    it('should render the primary CTA', async (): Promise<void> => {
      render(<App />)

      expect(await screen.findAllByRole('link', { name: primaryCta.label })).not.toHaveLength(0)
    })

    it('should render every lazy-loaded section', async (): Promise<void> => {
      render(<App />)

      expect(await screen.findByRole('region', { name: /come say hi/i })).toBeInTheDocument()
      expect(document.querySelector('a[href^="mailto:"]')).toBeNull()
    })
  })
})
