import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import DetailInfo from '~/components/position/candidate/DetailInfo.vue'
import type { PositionCandidate, PositionShow } from '~/repositories/resources'
import { HURDLE_RESULT, REQUIREMENT_IMPORTANCE, REQUIREMENT_VERDICT, SCORE_CATEGORY } from '~/types/enums'

function positionCandidate(totalScore: number | null): PositionCandidate {
  return {
    id: 1,
    totalScore,
    scoreCoverage: totalScore === null ? null : 100,
    hurdleResult: totalScore === null ? null : HURDLE_RESULT.PASSED,
    isScoreCalculated: totalScore !== null,
    score: totalScore === null
      ? null
      : {
          summary: 'Strong PHP developer.',
          categories: [{ category: SCORE_CATEGORY.HARD_SKILLS, score: totalScore }],
          verdicts: [{
            requirement: { id: 1, text: 'PHP', category: SCORE_CATEGORY.HARD_SKILLS, mandatory: true, importance: REQUIREMENT_IMPORTANCE.HIGH },
            verdict: REQUIREMENT_VERDICT.MET,
            evidence: '5 years of PHP',
            comment: 'Strong PHP skills.',
          }],
        },
    actions: [],
    sources: [],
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
    expect(wrapper.text()).toContain('The AI score is not available yet.')
  })

  it('shows the score when it is calculated', async () => {
    const wrapper = await mountDetailInfo(82)

    expect(wrapper.text()).toContain('Strong fit · 82')
    expect(wrapper.text()).toContain('Strong PHP developer.')
    expect(wrapper.text()).toContain('5 years of PHP')
    expect(wrapper.text()).not.toContain('The AI score is not available yet.')
  })

  it('shows the failure of the AI evaluation', async () => {
    const wrapper = await mountSuspended(DetailInfo, {
      props: {
        position: { id: 1 } as PositionShow,
        positionCandidate: { ...positionCandidate(null), scoreFailedAt: '2026-11-15T10:00:00+01:00' },
        hideActions: true,
        disableEdit: true,
      },
    })

    expect(wrapper.text()).toContain('AI evaluation failed')
    expect(wrapper.text()).toContain('The AI evaluation of the candidate failed.')
    expect(wrapper.text()).not.toContain('The AI score is not available yet.')
  })
})
