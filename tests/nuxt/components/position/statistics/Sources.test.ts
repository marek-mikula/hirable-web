import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Sources from '~/components/position/statistics/Sources.vue'
import { CANDIDATE_SOURCE_TYPE } from '~/types/enums'

describe('position statistics sources', () => {
  it('labels sources by the channel, the type or as unknown', async () => {
    const wrapper = await mountSuspended(Sources, {
      props: {
        sources: [
          { type: CANDIDATE_SOURCE_TYPE.ADVERTISEMENT, channelName: 'LinkedIn', candidatesCount: 2, interviewCount: 1, placementCount: 1 },
          { type: CANDIDATE_SOURCE_TYPE.POSITION_LINK, channelName: null, candidatesCount: 1, interviewCount: 0, placementCount: 0 },
          { type: null, channelName: null, candidatesCount: 1, interviewCount: 0, placementCount: 0 },
        ],
      },
    })

    const labels = wrapper.findAll('tbody tr td:first-child').map(cell => cell.text())

    expect(labels).toEqual(['LinkedIn Advertisement', 'Position link', 'Added from the database'])
  })

  it('shows an empty state', async () => {
    const wrapper = await mountSuspended(Sources, {
      props: { sources: [] },
    })

    expect(wrapper.find('table').exists()).toBe(false)
    expect(wrapper.text()).toContain('The position has no candidates yet.')
  })
})
