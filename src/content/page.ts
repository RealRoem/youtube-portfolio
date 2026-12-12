import { SECTION_IDS } from '@/constants'
import { PRIMARY_CTA_LABEL } from '@/content/labels'
import { DISCORD_URL, YOUTUBE_URL } from '@/content/site'
import type {
  AboutPoint,
  ChannelStats,
  ContactLink,
  FeaturedVideo,
  HeroMetric,
  NavigationItem,
  SponsorshipValue,
  StatItem,
} from '@/types'
import { formatCompactNumber } from '@/utils'

// Single source of truth for every number on the page, in meta data and in llms.txt.
export const channelStats: ChannelStats = {
  subscribers: 39_200,
  views: 13_200_000,
  discordMembers: 10_247,
  videos: 85,
}

export const SUBSCRIBER_GOAL = 50_000

const compact = (value: number): string => `${formatCompactNumber(value)}+`

export const navigationItems: readonly NavigationItem[] = [
  { label: 'About', href: `#${SECTION_IDS.about}` },
  { label: 'Stats', href: `#${SECTION_IDS.stats}` },
  { label: 'Videos', href: `#${SECTION_IDS.videos}` },
  { label: 'Sponsors', href: `#${SECTION_IDS.sponsorship}` },
  { label: 'Contact', href: `#${SECTION_IDS.contact}` },
]

export const primaryCta: NavigationItem = {
  label: PRIMARY_CTA_LABEL,
  href: YOUTUBE_URL,
}

export const heroMetrics: readonly HeroMetric[] = [
  { label: 'Subscribers', value: compact(channelStats.subscribers) },
  { label: 'Views', value: compact(channelStats.views) },
  { label: 'Discord', value: compact(channelStats.discordMembers) },
]

export const aboutPoints: readonly AboutPoint[] = [
  {
    eyebrow: 'Vision',
    title: 'I want to make Roblox games easier to understand',
    body:
      'I love taking games that feel messy at first and simplify them:' +
      ' what to build, what to avoid, tips and tricks, and what makes the most money',
  },
  {
    eyebrow: 'Strategy',
    title: 'I want to make videos in-depth, but still relevant',
    body: 'Every video has the intention of leaving the viewer not only knowing the tricks, but also understanding why they are using them',
  },
  {
    eyebrow: 'Community',
    title: 'I believe in being a present creator',
    body: 'I do not hide from the community. I actively answer comments on YouTube and talk to people in the discord server',
  },
]

export const stats: readonly StatItem[] = [
  {
    label: 'YouTube subscribers',
    value: channelStats.subscribers,
    suffix: '+',
  },
  {
    label: 'Lifetime views',
    value: channelStats.views,
    suffix: '+',
  },
  {
    label: 'Discord members',
    value: channelStats.discordMembers,
    suffix: '+',
    description: 'A direct place where I can talk with the most active viewers.',
    highlight: true,
  },
  {
    label: 'Published videos',
    value: channelStats.videos,
    suffix: '+',
  },
]

export const featuredVideos: readonly FeaturedVideo[] = [
  {
    id: 'AhosYM8azmw',
    title: 'Get Rich ABSURDLY Fast in Ultimate Mining Tycoon',
    theme: 'Long in-depth guide',
    thumbnailAlt: 'Thumbnail for Roem Ultimate Mining Tycoon money guide',
    thumbnailUrl: 'https://i.ytimg.com/vi/AhosYM8azmw/maxresdefault.jpg',
    thumbnailWebpUrl: 'https://i.ytimg.com/vi_webp/AhosYM8azmw/maxresdefault.webp',
    watchUrl: 'https://www.youtube.com/watch?v=AhosYM8azmw',
  },
  {
    id: 'A8fsf_pHNfc',
    title: 'I Spent 100 Days Building a MASSIVE Restaurant in Roblox',
    theme: 'Entertainment / challenge',
    thumbnailAlt: 'Thumbnail for Roem 100 days Restaurant Tycoon 3 video',
    thumbnailUrl: 'https://i.ytimg.com/vi/A8fsf_pHNfc/maxresdefault.jpg',
    thumbnailWebpUrl: 'https://i.ytimg.com/vi_webp/A8fsf_pHNfc/maxresdefault.webp',
    watchUrl: 'https://www.youtube.com/watch?v=A8fsf_pHNfc',
  },
  {
    id: 'QYOVAB7dAzw',
    title: '12 GENIUS Tips to Get Rich FAST in Restaurant Tycoon 3',
    theme: 'Quick and relevant tips',
    thumbnailAlt: 'Thumbnail for Roem Restaurant Tycoon 3 genius tips video',
    thumbnailUrl: 'https://i.ytimg.com/vi/QYOVAB7dAzw/maxresdefault.jpg',
    thumbnailWebpUrl: 'https://i.ytimg.com/vi_webp/QYOVAB7dAzw/maxresdefault.webp',
    watchUrl: 'https://www.youtube.com/watch?v=QYOVAB7dAzw',
  },
]

export const sponsorshipValues: readonly SponsorshipValue[] = [
  {
    title: 'I can explain the product naturally',
    body: 'The best sponsor fit is something I can actually show, test, or explain inside a Roblox/gaming context',
  },
  {
    title: 'I know how to make the message feel useful',
    body: 'If the sponsor is useful, I can make it a clear and valuable choice for the viewers',
  },
  {
    title: 'I can continue the campaign in Discord',
    body: 'If it makes sense, I can follow up with links, questions, announcements, or extra context for the people who are most engaged',
  },
  {
    title: 'I keep the process simple',
    body: 'Send me the goal, the message, the deadline, and the links. I can help shape it into something that fits the channel',
  },
]

export const contactLinks: readonly ContactLink[] = [
  {
    label: 'Visit YouTube',
    href: YOUTUBE_URL,
    ariaLabel: 'Open Roem YouTube channel',
    brand: 'youtube',
  },
  {
    label: 'Join Discord',
    href: DISCORD_URL,
    ariaLabel: 'Open Roem Discord community',
    brand: 'discord',
  },
]
