import { memo } from 'react'

import { Reveal } from '@/components/Reveal'
import { Section } from '@/components/Section'
import { VideoCard } from '@/components/VideoCard'
import { SECTION_IDS, STAGGER_DELAY_SECONDS } from '@/constants'
import { featuredVideos } from '@/content/page'
import { theme } from '@/styles/theme'
import { cx } from '@/utils'

const CARD_TILTS: readonly string[] = ['xl:-rotate-2', 'xl:mt-12 xl:rotate-1', 'xl:-rotate-1']

const Videos = memo(
  (): React.JSX.Element => (
    <Section
      className={theme.layout.sectionVideos}
      id={SECTION_IDS.videos}
      labelledBy="featured-videos-title"
    >
      <Reveal className="max-w-4xl">
        <h2 className={theme.text.sectionTitle} id="featured-videos-title">
          3 different video formats
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {featuredVideos.map((video, index) => (
          <Reveal delay={index * STAGGER_DELAY_SECONDS} key={video.id}>
            <div className={cx(CARD_TILTS[index])}>
              <VideoCard video={video} />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
)

Videos.displayName = 'Videos'

export default Videos
