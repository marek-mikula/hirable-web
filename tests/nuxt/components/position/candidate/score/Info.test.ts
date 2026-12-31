import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Info from '~/components/position/candidate/score/Info.vue'
import type { PositionCandidate, PositionCandidateVerdict } from '~/repositories/resources'
import { HURDLE_RESULT, REQUIREMENT_IMPORTANCE, REQUIREMENT_VERDICT, SCORE_CATEGORY } from '~/types/enums'

function verdict(id: number, text: string, mandatory: boolean, value: REQUIREMENT_VERDICT, evidence: string | null): PositionCandidateVerdict {
  return {
    requirement: { id, text, category: SCORE_CATEGORY.EXPERIENCE, mandatory, importance: REQUIREMENT_IMPORTANCE.HIGH },
    verdict: value,
    evidence,
    comment: `Comment of ${text}.`,
  }
}

const positionCandidate = {
  totalScore: 50,
  scoreCoverage: 48,
  hurdleResult: HURDLE_RESULT.UNVERIFIED,
  isScoreCalculated: true,
  score: {
    summary: 'Experienced accountant.',
    categories: [{ category: SCORE_CATEGORY.EXPERIENCE, score: 50 }],
    verdicts: [
      verdict(1, 'Bookkeeping', true, REQUIREMENT_VERDICT.MET, 'Bookkeeping of two companies'),
      verdict(2, 'Annual closings', true, REQUIREMENT_VERDICT.NO_EVIDENCE, null),
    ],
  },
} as unknown as PositionCandidate

describe('position candidate score info', () => {
  it('shows the summary, hurdle, coverage, categories and verdicts', async () => {
    const wrapper = await mountSuspended(Info, { props: { positionCandidate } })

    expect(wrapper.text()).toContain('Experienced accountant.')
    expect(wrapper.text()).toContain('To verify')
    expect(wrapper.text()).toContain('48 %')
    expect(wrapper.text()).toContain('Experience')
    expect(wrapper.text()).toContain('Bookkeeping of two companies')
    expect(wrapper.text()).toContain('Comment of Annual closings.')
    expect(wrapper.text()).toContain('Verify in an interview')
  })

  it('colors verdicts by their result', async () => {
    const wrapper = await mountSuspended(Info, { props: { positionCandidate } })

    const verdictBadges = wrapper.findAll('li span.rounded-full').filter(badge => ['Met', 'No evidence'].includes(badge.text()))

    expect(verdictBadges.map(badge => [badge.text(), badge.classes().includes('text-success'), badge.classes().includes('text-muted')])).toEqual([
      ['Met', true, false],
      ['No evidence', false, true],
    ])
  })

  it('leaves out the verdicts in the compact mode', async () => {
    const wrapper = await mountSuspended(Info, { props: { positionCandidate, compact: true } })

    expect(wrapper.text()).toContain('Experienced accountant.')
    expect(wrapper.text()).not.toContain('Bookkeeping of two companies')
    expect(wrapper.text()).not.toContain('Verify in an interview')
  })
})
