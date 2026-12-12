import type { ReactNode } from 'react'

import type { ButtonVariant } from '@/styles/theme'

// Page content

export interface ChannelStats {
  readonly subscribers: number
  readonly views: number
  readonly discordMembers: number
  readonly videos: number
}

export interface NavigationItem {
  readonly label: string
  readonly href: string
}

export interface HeroMetric {
  readonly label: string
  readonly value: string
}

export interface AboutPoint {
  readonly eyebrow: string
  readonly title: string
  readonly body: string
}

export interface StatItem {
  readonly label: string
  readonly value: number
  readonly suffix: string
  readonly description?: string
  readonly highlight?: boolean
}

export interface FeaturedVideo {
  readonly id: string
  readonly title: string
  readonly theme: string
  readonly thumbnailAlt: string
  readonly thumbnailUrl: string
  readonly thumbnailWebpUrl: string
  readonly watchUrl: string
}

export interface SponsorshipValue {
  readonly title: string
  readonly body: string
}

export interface ContactLink {
  readonly label: string
  readonly href: string
  readonly ariaLabel: string
  readonly brand: 'discord' | 'youtube'
}

// Component props

export interface ErrorBoundaryProps {
  readonly children: ReactNode
}

export interface ErrorBoundaryState {
  readonly hasError: boolean
}

export interface ButtonProps {
  readonly children: ReactNode
  readonly href: string
  readonly ariaLabel: string
  readonly variant?: ButtonVariant
  readonly className?: string
}

export interface SectionProps {
  readonly children: ReactNode
  readonly id: string
  readonly className?: string
  readonly labelledBy?: string
}

export interface RevealProps {
  readonly children: ReactNode
  readonly className?: string
  readonly delay?: number
}

export interface StatCardProps {
  readonly stat: StatItem
}

export interface VideoCardProps {
  readonly video: FeaturedVideo
}

export interface CoinParticle {
  readonly id: number
  readonly x: number
  readonly y: number
}

export interface CoinBurstProps {
  readonly children: ReactNode
  readonly ariaLabel: string
  readonly className?: string
}

export interface TickerProps {
  readonly items: readonly string[]
}

export interface SparklePosition {
  readonly left: number
  readonly top: number
  readonly delaySeconds: number
}
