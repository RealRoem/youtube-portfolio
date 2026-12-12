import {
  aboutPoints,
  channelStats,
  contactLinks,
  featuredVideos,
  sponsorshipValues,
} from '@/content/page'
import {
  CREATOR_HANDLE,
  CREATOR_NAME,
  DISCORD_URL,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
  YOUTUBE_URL,
} from '@/content/site'
import { formatCompactNumber } from '@/utils'

// Everything here is generated from src/content at build time (scripts/prerender.mjs),
// so search engines and AI models always see the same facts as the visible page.

const PERSON_ID = `${SITE_URL}/#person`
const KNOWS_ABOUT: readonly string[] = [
  'Roblox',
  'Roblox tycoon games',
  'Roblox simulator games',
  'Gaming guides',
  'YouTube content creation',
]

const compact = (value: number): string => `${formatCompactNumber(value)}+`

export const buildStructuredData = (): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      inLanguage: 'en',
      publisher: { '@id': PERSON_ID },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      name: SITE_TITLE,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': PERSON_ID },
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Roem',
      alternateName: [CREATOR_NAME, CREATOR_HANDLE],
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/favicon-192x192.png`,
      jobTitle: 'YouTube creator',
      description: SITE_DESCRIPTION,
      knowsAbout: KNOWS_ABOUT,
      sameAs: [YOUTUBE_URL, DISCORD_URL],
      interactionStatistic: {
        '@type': 'InteractionCounter',
        interactionType: 'https://schema.org/FollowAction',
        userInteractionCount: channelStats.subscribers,
      },
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#featured-videos`,
      name: `Featured videos by ${CREATOR_NAME}`,
      itemListElement: featuredVideos.map((video, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: video.title,
        url: video.watchUrl,
      })),
    },
  ],
})

export const buildLlmsTxt = (): string =>
  [
    `# Roem (${CREATOR_NAME})`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    '## Key facts',
    '',
    `- YouTube channel: ${CREATOR_HANDLE} (${YOUTUBE_URL})`,
    `- Subscribers: ${compact(channelStats.subscribers)}`,
    `- Lifetime views: ${compact(channelStats.views)}`,
    `- Published videos: ${compact(channelStats.videos)}`,
    `- Discord community: ${compact(channelStats.discordMembers)} members (${DISCORD_URL})`,
    `- Topics: ${KNOWS_ABOUT.join(', ')}`,
    '',
    '## What Roem makes',
    '',
    ...aboutPoints.map((point) => `- ${point.title}: ${point.body}.`),
    '',
    '## Featured videos',
    '',
    ...featuredVideos.map((video) => `- [${video.title}](${video.watchUrl}): ${video.theme}`),
    '',
    '## Working with sponsors',
    '',
    ...sponsorshipValues.map((value) => `- ${value.title}: ${value.body}.`),
    '',
    '## Links',
    '',
    `- [Portfolio](${SITE_URL}/)`,
    ...contactLinks.map((link) => `- [${link.label}](${link.href})`),
    '',
  ].join('\n')
