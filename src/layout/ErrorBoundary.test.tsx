import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ErrorBoundary } from './ErrorBoundary'

const ThrowingChild = (): React.JSX.Element => {
  throw new Error('Render failed')
}

describe('ErrorBoundary', (): void => {
  describe('when a child fails during render', (): void => {
    it('should show a fallback and report the error', (): void => {
      render(
        <ErrorBoundary>
          <ThrowingChild />
        </ErrorBoundary>
      )

      expect(screen.getByRole('main')).toBeInTheDocument()
      expect(globalThis.reportError).toHaveBeenCalled()
    })
  })
})
