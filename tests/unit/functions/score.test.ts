import { describe, expect, it } from 'vitest'
import type { PositionCandidate, PositionCandidateScore, PositionCandidateVerdict } from '~/repositories/resources'
import { HURDLE_RESULT, POSITION_CANDIDATE_PRIORITY, REQUIREMENT_IMPORTANCE, REQUIREMENT_VERDICT, SCORE_BAND, SCORE_CATEGORY } from '~/types/enums'
import { comparePositionCandidates, getScoreBand, getVerdictsToVerify } from '~/functions/score'

function verdict(id: number, category: SCORE_CATEGORY, mandatory: boolean, value: REQUIREMENT_VERDICT): PositionCandidateVerdict {
  return {
    requirement: { id, text: `Requirement ${id}`, category, mandatory, importance: REQUIREMENT_IMPORTANCE.MEDIUM },
    verdict: value,
    evidence: null,
    comment: 'Comment.',
  }
}

function positionCandidate(id: number, attributes: Partial<PositionCandidate>): PositionCandidate {
  return {
    id,
    priority: POSITION_CANDIDATE_PRIORITY.NONE,
    hurdleResult: null,
    totalScore: null,
    updatedAt: '2026-11-01T10:00:00+00:00',
    ...attributes,
  } as PositionCandidate
}

describe('getScoreBand', () => {
  it.each([
    [100, SCORE_BAND.STRONG],
    [80, SCORE_BAND.STRONG],
    [79, SCORE_BAND.GOOD],
    [60, SCORE_BAND.GOOD],
    [59, SCORE_BAND.PARTIAL],
    [40, SCORE_BAND.PARTIAL],
    [39, SCORE_BAND.WEAK],
    [0, SCORE_BAND.WEAK],
  ])('returns the band of score %i', (totalScore, band) => {
    expect(getScoreBand(totalScore)).toBe(band)
  })
})

describe('getVerdictsToVerify', () => {
  it('returns unverified mandatory requirements and soft skills without evidence', () => {
    const score: PositionCandidateScore = {
      summary: 'Summary.',
      categories: [],
      verdicts: [
        verdict(1, SCORE_CATEGORY.EXPERIENCE, true, REQUIREMENT_VERDICT.MET),
        verdict(2, SCORE_CATEGORY.EDUCATION, true, REQUIREMENT_VERDICT.PARTIAL),
        verdict(3, SCORE_CATEGORY.LANGUAGE_SKILLS, true, REQUIREMENT_VERDICT.NO_EVIDENCE),
        verdict(4, SCORE_CATEGORY.HARD_SKILLS, true, REQUIREMENT_VERDICT.NOT_MET),
        verdict(5, SCORE_CATEGORY.SOFT_SKILLS, false, REQUIREMENT_VERDICT.NO_EVIDENCE),
        verdict(6, SCORE_CATEGORY.HARD_SKILLS, false, REQUIREMENT_VERDICT.NO_EVIDENCE),
        verdict(7, SCORE_CATEGORY.SOFT_SKILLS, false, REQUIREMENT_VERDICT.PARTIAL),
      ],
    }

    expect(getVerdictsToVerify(score).map(item => item.requirement.id)).toEqual([2, 3, 5])
  })
})

describe('comparePositionCandidates', () => {
  it('sorts by priority, hurdle result, score and the last update', () => {
    const positionCandidates = [
      positionCandidate(1, { hurdleResult: null, totalScore: null }),
      positionCandidate(2, { hurdleResult: HURDLE_RESULT.FAILED, totalScore: 95 }),
      positionCandidate(3, { hurdleResult: HURDLE_RESULT.PASSED, totalScore: 60 }),
      positionCandidate(4, { hurdleResult: HURDLE_RESULT.UNVERIFIED, totalScore: 90 }),
      positionCandidate(5, { hurdleResult: HURDLE_RESULT.PASSED, totalScore: 85 }),
      positionCandidate(6, { priority: POSITION_CANDIDATE_PRIORITY.LOW }),
      positionCandidate(7, { hurdleResult: HURDLE_RESULT.PASSED, totalScore: 85, updatedAt: '2026-10-01T10:00:00+00:00' }),
    ]

    expect(positionCandidates.sort(comparePositionCandidates).map(item => item.id)).toEqual([6, 7, 5, 3, 4, 2, 1])
  })
})
