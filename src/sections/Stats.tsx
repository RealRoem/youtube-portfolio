import { memo } from 'react'

import { Reveal } from '@/components/Reveal'
import { Section } from '@/components/Section'
import { StatCard } from '@/components/StatCard'
import { SECTION_IDS, STAGGER_DELAY_SECONDS } from '@/constants'
import { stats } from '@/content/page'
import { theme } from '@/styles/theme'

const Stats = memo(
  (): React.JSX.Element => (
    <div className={theme.layout.sectionStats}>
      <span aria-hidden="true" className={theme.layout.zigzagTop} />
      <span aria-hidden="true" className={theme.layout.zigzagBottom} />
      <Section id={SECTION_IDS.stats} labelledBy="stats-title">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <Reveal>
            <h2 className={theme.text.sectionTitle} id="stats-title">
              My audience is niche, but very intentional
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className={theme.text.body}>
              I do not believe reaching everyone creates high engagement. I therefore specifically
              reach out to Roblox players who are looking for help with games they already play
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal delay={index * STAGGER_DELAY_SECONDS} key={stat.label}>
              <StatCard stat={stat} />
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  )
)

Stats.displayName = 'Stats'

export default Stats
