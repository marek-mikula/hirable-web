import { mountSuspended } from '@nuxt/test-utils/runtime'
import type { VueWrapper } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Tabs from '~/components/candidate/detail/Tabs.vue'
import type { CandidateShow } from '~/repositories/resources'
import { CANDIDATE_DETAIL_TAB } from '~/types/enums'

function candidate(positionCandidatesCount: number, evaluationsCount: number): CandidateShow {
  return { id: 1, positionCandidatesCount, evaluationsCount } as CandidateShow
}

function tabTexts(wrapper: VueWrapper): string[] {
  return wrapper.findAll('a').map(link => link.findAll('span').map(span => span.text()).join(' '))
}

describe('candidate detail tabs', () => {
  it('shows counts of positions and evaluations of the candidate', async () => {
    const wrapper = await mountSuspended(Tabs, {
      props: { candidate: candidate(2, 7), tab: CANDIDATE_DETAIL_TAB.DETAIL },
    })

    expect(tabTexts(wrapper)).toEqual(['Detail', 'Positions 2', 'Evaluation 7', 'History'])
  })

  it('updates the counts when the candidate changes', async () => {
    const wrapper = await mountSuspended(Tabs, {
      props: { candidate: candidate(2, 7), tab: CANDIDATE_DETAIL_TAB.DETAIL },
    })

    await wrapper.setProps({ candidate: candidate(3, 0) })

    expect(tabTexts(wrapper)).toEqual(['Detail', 'Positions 3', 'Evaluation 0', 'History'])
  })
})
