import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Summary from '~/components/position/statistics/Summary.vue'
import type { PositionStatistics } from '~/repositories/resources'

function summary(overrides: Partial<PositionStatistics['summary']> = {}): PositionStatistics['summary'] {
  return {
    candidatesCount: 4,
    activeCandidatesCount: 2,
    placedCandidatesCount: 1,
    rejectedCandidatesCount: 1,
    jobSeatsNum: 2,
    offersCount: 2,
    acceptedOffersCount: 1,
    rejectedOffersCount: 1,
    offerAcceptanceRate: 50,
    timeToHireDays: 12.5,
    timeToFillDays: 20,
    openDays: 30,
    ...overrides,
  }
}

describe('position statistics summary', () => {
  it('shows the counts, rates and durations', async () => {
    const wrapper = await mountSuspended(Summary, {
      props: { summary: summary() },
    })

    expect(wrapper.text()).toContain('1/2')
    expect(wrapper.text()).toContain('50 %')
    expect(wrapper.text()).toContain('12.5 d')
    expect(wrapper.text()).toContain('20 d')
    expect(wrapper.text()).toContain('30 d')
  })

  it('shows a dash for unknown values', async () => {
    const wrapper = await mountSuspended(Summary, {
      props: { summary: summary({ offerAcceptanceRate: null, timeToHireDays: null, timeToFillDays: null, openDays: null }) },
    })

    expect(wrapper.findAll('dd').filter(item => item.text() === '-')).toHaveLength(4)
  })
})
