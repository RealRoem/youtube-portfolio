import { renderToString } from 'react-dom/server'

import { App } from '@/App'
import { buildLlmsTxt, buildStructuredData } from '@/seo'

// Build-time entry used by scripts/prerender.mjs. Never shipped to the browser.

export const renderApp = (): string => renderToString(<App />)

export const structuredDataJson = (): string =>
  // Escape "<" so the JSON can never close the surrounding <script> tag.
  JSON.stringify(buildStructuredData()).replace(/</g, '\\u003c')

export const llmsTxt = (): string => buildLlmsTxt()
