import { MotionConfig } from 'framer-motion'

import { Ticker } from '@/components/Ticker'
import { TICKER_ITEMS } from '@/content/labels'
import { ErrorBoundary } from '@/layout/ErrorBoundary'
import { Navbar } from '@/layout/Navbar'
import About from '@/sections/About'
import Contact from '@/sections/Contact'
import Hero from '@/sections/Hero'
import Sponsorship from '@/sections/Sponsorship'
import Stats from '@/sections/Stats'
import Videos from '@/sections/Videos'
import { theme } from '@/styles/theme'

// All sections render eagerly so the build-time prerender (scripts/prerender.mjs) can put the
// whole page into index.html for search engines and AI crawlers. Each section is ~1 kB gzipped,
// so splitting them out cost more requests than it saved.
export const App = (): React.JSX.Element => (
  <MotionConfig reducedMotion="user">
    <ErrorBoundary>
      <div className={theme.layout.page}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Stats />
          <Ticker items={TICKER_ITEMS} />
          <Videos />
          <Sponsorship />
          <Contact />
        </main>
      </div>
    </ErrorBoundary>
  </MotionConfig>
)
