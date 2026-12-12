import { MotionConfig } from 'framer-motion'
import { lazy, Suspense } from 'react'

import { Ticker } from '@/components/Ticker'
import { TICKER_ITEMS } from '@/content/labels'
import { ErrorBoundary } from '@/layout/ErrorBoundary'
import { LoadingFallback } from '@/layout/LoadingFallback'
import { Navbar } from '@/layout/Navbar'
import Hero from '@/sections/Hero'
import { theme } from '@/styles/theme'

// Hero is above the fold and loads eagerly; everything below it is split out.
const About = lazy(() => import('@/sections/About'))
const Stats = lazy(() => import('@/sections/Stats'))
const Videos = lazy(() => import('@/sections/Videos'))
const Sponsorship = lazy(() => import('@/sections/Sponsorship'))
const Contact = lazy(() => import('@/sections/Contact'))

export const App = (): React.JSX.Element => (
  <MotionConfig reducedMotion="user">
    <ErrorBoundary>
      <div className={theme.layout.page}>
        <Navbar />
        <main>
          <Hero />
          <Suspense fallback={<LoadingFallback />}>
            <About />
            <Stats />
            <Ticker items={TICKER_ITEMS} />
            <Videos />
            <Sponsorship />
            <Contact />
          </Suspense>
        </main>
      </div>
    </ErrorBoundary>
  </MotionConfig>
)
