import { memo } from 'react'

import bannerJpg from '@/assets/images/banner.jpg'
import bannerWebp from '@/assets/images/banner.webp'
import { Button } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { Section } from '@/components/Section'
import { SECTION_IDS } from '@/constants'
import { contactLinks } from '@/content/page'
import { theme } from '@/styles/theme'
import type { SparklePosition } from '@/types'

const SCENE_SPARKLES: readonly SparklePosition[] = [
  { left: 51.5, top: 79, delaySeconds: 0 },
  { left: 58, top: 75.5, delaySeconds: 0.8 },
  { left: 86, top: 90, delaySeconds: 1.6 },
  { left: 94.5, top: 88.5, delaySeconds: 0.4 },
  { left: 15, top: 91.6, delaySeconds: 1.2 },
  { left: 21, top: 89, delaySeconds: 2 },
]

const CoinSparkles = (): React.JSX.Element => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
    {SCENE_SPARKLES.map((sparkle) => (
      <svg
        className="absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 animate-sparkle"
        key={`${String(sparkle.left)}-${String(sparkle.top)}`}
        style={{
          left: `${String(sparkle.left)}%`,
          top: `${String(sparkle.top)}%`,
          animationDelay: `${String(sparkle.delaySeconds)}s`,
        }}
        viewBox="0 0 24 24"
      >
        <path d="M12 0 14.5 9.5 24 12 14.5 14.5 12 24 9.5 14.5 0 12 9.5 9.5Z" fill="#fff4bf" />
      </svg>
    ))}
  </div>
)

const Contact = memo(
  (): React.JSX.Element => (
    <Section
      className="relative isolate overflow-hidden border-t-4 border-ink-950 bg-ink-900 pb-64 pt-24 lg:aspect-[1920/1069] lg:pb-0 lg:pt-[7vw]"
      id={SECTION_IDS.contact}
      labelledBy="contact-title"
    >
      <Reveal>
        <div className={`${theme.surface.panel} mx-auto max-w-2xl p-8 text-center sm:p-12`}>
          <h2 className={theme.text.sectionTitle} id="contact-title">
            Come say hi
          </h2>
          <p className={`mt-6 ${theme.text.body}`}>
            The easiest way to reach me is through my YouTube channel or the Discord community
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            {contactLinks.map((link, index) => (
              <Button
                ariaLabel={link.ariaLabel}
                href={link.href}
                key={link.href}
                variant={index === 0 ? 'primary' : 'secondary'}
              >
                {link.label}
              </Button>
            ))}
          </div>
        </div>
      </Reveal>
      <picture aria-hidden="true">
        <source srcSet={bannerWebp} type="image/webp" />
        <img
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover object-bottom"
          height={1069}
          loading="lazy"
          src={bannerJpg}
          width={1920}
        />
      </picture>
      <CoinSparkles />
    </Section>
  )
)

Contact.displayName = 'Contact'

export default Contact
