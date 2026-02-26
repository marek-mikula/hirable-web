import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import List from '~/components/candidate/source/List.vue'
import type { CandidateSource, Position } from '~/repositories/resources'
import { CANDIDATE_SOURCE_TYPE } from '~/types/enums'

function source(overrides: Partial<CandidateSource> = {}): CandidateSource {
  return {
    id: 1,
    type: CANDIDATE_SOURCE_TYPE.ADVERTISEMENT,
    channelId: 2,
    advertisementPublicationId: 3,
    positionId: 4,
    applicationId: 5,
    userId: null,
    createdAt: '2026-11-14T10:00:00+01:00',
    channel: { id: 2, key: 'linkedin', name: 'LinkedIn', isCustom: false },
    position: { id: 4, name: 'Backend developer' } as Position,
    user: null,
    ...overrides,
  }
}

describe('candidate source list', () => {
  it('renders the channel and the position of every source', async () => {
    const wrapper = await mountSuspended(List, {
      props: { sources: [source()] },
    })

    expect(wrapper.text()).toContain('LinkedIn')
    expect(wrapper.text()).toContain('Backend developer')
  })

  it('shows the type next to the channel only once', async () => {
    const wrapper = await mountSuspended(List, {
      props: { sources: [
        source({ id: 1 }),
        source({ id: 2, type: CANDIDATE_SOURCE_TYPE.MANUAL_IMPORT, channelId: null, channel: null }),
      ] },
    })

    const rows = wrapper.findAll('li').map(row => row.text())

    expect(rows[0]).toContain('LinkedIn')
    expect(rows[0]).toContain('Advertisement')
    expect(rows[1]!.split('Manual import')).toHaveLength(2)
  })

  it('hides the position when asked to', async () => {
    const wrapper = await mountSuspended(List, {
      props: { sources: [source()], hidePosition: true },
    })

    expect(wrapper.text()).not.toContain('Backend developer')
  })

  it('renders an empty state without sources', async () => {
    const wrapper = await mountSuspended(List, {
      props: { sources: [] },
    })

    expect(wrapper.findAll('li')).toHaveLength(0)
  })
})
