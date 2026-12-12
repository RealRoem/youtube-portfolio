import { describe, expect, it } from 'vitest'

import { channelStats, featuredVideos } from '@/content/page'
import { SITE_DESCRIPTION, YOUTUBE_URL } from '@/content/site'

import { buildLlmsTxt, buildStructuredData } from './seo'

interface GraphNode {
  readonly '@type': string
  readonly [key: string]: unknown
}

const findNode = (type: string): GraphNode | undefined =>
  (buildStructuredData()['@graph'] as readonly GraphNode[]).find((node) => node['@type'] === type)

describe('buildStructuredData', (): void => {
  describe('when generating JSON-LD', (): void => {
    it('should describe Roem as a person linked to the YouTube channel', (): void => {
      const person = findNode('Person')

      expect(person?.name).toBe('Roem')
      expect(person?.sameAs).toContain(YOUTUBE_URL)
      expect(person?.description).toBe(SITE_DESCRIPTION)
    })

    it('should list every featured video', (): void => {
      const list = findNode('ItemList')

      expect(list?.itemListElement).toHaveLength(featuredVideos.length)
    })

    it('should serialize to valid JSON', (): void => {
      const roundTrip: unknown = JSON.parse(JSON.stringify(buildStructuredData()))

      expect(roundTrip).toEqual(buildStructuredData())
    })
  })
})

describe('buildLlmsTxt', (): void => {
  describe('when generating llms.txt', (): void => {
    it('should start with a title and a summary line', (): void => {
      const lines = buildLlmsTxt().split('\n')

      expect(lines[0]).toMatch(/^# Roem/)
      expect(lines[2]).toBe(`> ${SITE_DESCRIPTION}`)
    })

    it('should use the same numbers as the page', (): void => {
      expect(buildLlmsTxt()).toContain(`${String(Math.round(channelStats.subscribers / 1000))}K+`)
    })

    it('should link every featured video', (): void => {
      featuredVideos.forEach((video) => {
        expect(buildLlmsTxt()).toContain(video.watchUrl)
      })
    })
  })
})
