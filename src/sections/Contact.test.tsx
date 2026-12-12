import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'

import { contactLinks } from '@/content/page'

import Contact from './Contact'

describe('Contact', (): void => {
  describe('when rendered', (): void => {
    it('should render every contact action with its link target', (): void => {
      render(<Contact />)

      contactLinks.forEach((link) => {
        expect(screen.getByRole('link', { name: link.ariaLabel })).toHaveAttribute(
          'href',
          link.href
        )
      })
    })

    it('should not expose any email address', (): void => {
      const { container } = render(<Contact />)

      expect(container.querySelector('a[href^="mailto:"]')).toBeNull()
      expect(container.textContent).not.toMatch(/@\S+\.\w+/)
    })

    it('should have no accessibility violations', async (): Promise<void> => {
      const { container } = render(<Contact />)

      expect(await axe(container)).toHaveNoViolations()
    })
  })
})
