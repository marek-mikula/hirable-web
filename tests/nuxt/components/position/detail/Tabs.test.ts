import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import type { VueWrapper } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import Tabs from '~/components/position/detail/Tabs.vue'
import type { PositionShow } from '~/repositories/resources'
import { POSITION_DETAIL_TAB } from '~/types/enums'

const { canIndexPositionCandidates, canShowStatistics } = vi.hoisted(() => ({
  canIndexPositionCandidates: vi.fn(() => true),
  canShowStatistics: vi.fn(() => true),
}))

mockNuxtImport('usePolicy', () => () => ({
  position: {
    statistics: canShowStatistics,
  },
  positionCandidate: {
    index: canIndexPositionCandidates,
  },
}))

function position(positionCandidatesCount: number, advertisementsCount: number): PositionShow {
  return { id: 1, positionCandidatesCount, advertisementsCount } as PositionShow
}

function tabTexts(wrapper: VueWrapper): string[] {
  return wrapper.findAll('a').map(link => link.findAll('span').map(span => span.text()).join(' '))
}

describe('position detail tabs', () => {
  beforeEach(() => {
    canIndexPositionCandidates.mockReturnValue(true)
    canShowStatistics.mockReturnValue(true)
  })

  it('shows counts of candidates and advertisements of the position', async () => {
    const wrapper = await mountSuspended(Tabs, {
      props: { position: position(3, 5), tab: POSITION_DETAIL_TAB.DETAIL },
    })

    expect(tabTexts(wrapper)).toEqual(['Detail', 'Candidates 3', 'Advertisements 5', 'Statistics'])
  })

  it('updates the counts when the position changes', async () => {
    const wrapper = await mountSuspended(Tabs, {
      props: { position: position(3, 5), tab: POSITION_DETAIL_TAB.DETAIL },
    })

    await wrapper.setProps({ position: position(4, 0) })

    expect(tabTexts(wrapper)).toEqual(['Detail', 'Candidates 4', 'Advertisements 0', 'Statistics'])
  })

  it('hides the candidates tab when the user cannot list candidates of the position', async () => {
    canIndexPositionCandidates.mockReturnValue(false)

    const wrapper = await mountSuspended(Tabs, {
      props: { position: position(3, 5), tab: POSITION_DETAIL_TAB.DETAIL },
    })

    expect(tabTexts(wrapper)).toEqual(['Detail', 'Advertisements 5', 'Statistics'])
  })

  it('hides the statistics tab when the user cannot show statistics of the position', async () => {
    canShowStatistics.mockReturnValue(false)

    const wrapper = await mountSuspended(Tabs, {
      props: { position: position(3, 5), tab: POSITION_DETAIL_TAB.DETAIL },
    })

    expect(tabTexts(wrapper)).toEqual(['Detail', 'Candidates 3', 'Advertisements 5'])
  })
})
