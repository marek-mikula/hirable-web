import type { PositionCandidate, PositionCandidateScore, PositionCandidateVerdict } from '~/repositories/resources'
import { HURDLE_RESULT, REQUIREMENT_VERDICT, SCORE_BAND, SCORE_CATEGORY } from '~/types/enums'
import { positionCandidateConfig } from '~/config/positionCandidate'

const HURDLE_RESULT_ORDER: HURDLE_RESULT[] = [
  HURDLE_RESULT.PASSED,
  HURDLE_RESULT.UNVERIFIED,
  HURDLE_RESULT.FAILED,
]

export function getScoreBand(totalScore: number): SCORE_BAND {
  const { scoreBands } = positionCandidateConfig

  if (totalScore >= scoreBands.strong) {
    return SCORE_BAND.STRONG
  }

  if (totalScore >= scoreBands.good) {
    return SCORE_BAND.GOOD
  }

  if (totalScore >= scoreBands.partial) {
    return SCORE_BAND.PARTIAL
  }

  return SCORE_BAND.WEAK
}

export function getVerdictsToVerify(score: PositionCandidateScore): PositionCandidateVerdict[] {
  return score.verdicts.filter((verdict) => {
    if (verdict.requirement.mandatory) {
      return verdict.verdict === REQUIREMENT_VERDICT.PARTIAL || verdict.verdict === REQUIREMENT_VERDICT.NO_EVIDENCE
    }

    return verdict.requirement.category === SCORE_CATEGORY.SOFT_SKILLS && verdict.verdict === REQUIREMENT_VERDICT.NO_EVIDENCE
  })
}

export function comparePositionCandidates(a: PositionCandidate, b: PositionCandidate): number {
  if (a.priority !== b.priority) {
    return b.priority - a.priority
  }

  const hurdleA = a.hurdleResult === null ? HURDLE_RESULT_ORDER.length : HURDLE_RESULT_ORDER.indexOf(a.hurdleResult)
  const hurdleB = b.hurdleResult === null ? HURDLE_RESULT_ORDER.length : HURDLE_RESULT_ORDER.indexOf(b.hurdleResult)

  if (hurdleA !== hurdleB) {
    return hurdleA - hurdleB
  }

  if (a.totalScore !== b.totalScore) {
    return (b.totalScore ?? -1) - (a.totalScore ?? -1)
  }

  return new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
}
