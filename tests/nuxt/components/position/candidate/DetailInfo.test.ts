import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import DetailInfo from '~/components/position/candidate/DetailInfo.vue'
import type { PositionCandidate, PositionShow } from '~/repositories/resources'

function positionCandidate(totalScore: number | null): PositionCandidate {
  return {
    id: 1,
    score: totalScore === null
      ? []
      : [{ score: totalScore, weight: 50, comment: 'Strong PHP skills.', category: 'hardSkills' }],
    totalScore,
    isScoreCalculated: totalScore !== null,
    actions: [],
  } as unknown as PositionCandidate
}

function mountDetailInfo(totalScore: number | null) {
  return mountSuspended(DetailInfo, {
    props: {
      position: { id: 1 } as PositionShow,
      positionCandidate: positionCandidate(totalScore),
      hideActions: true,
    },
  })
}

describe('position candidate detail info', () => {
  it('shows a pending message while the score is being calculated', async () => {
    const wrapper = await mountDetailInfo(null)

    expect(wrapper.text()).not.toContain('null')
    expect(wrapper.text()).toContain('The AI score is being calculated.')
  })

  it('shows the score when it is calculated', async () => {
    const wrapper = await mountDetailInfo(72)

    expect(wrapper.text()).toContain('72 / 100')
    expect(wrapper.text()).not.toContain('The AI score is being calculated.')
  })
})
