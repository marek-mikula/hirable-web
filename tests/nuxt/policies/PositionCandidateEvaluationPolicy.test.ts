import { mockNuxtImport } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { PositionCandidateEvaluationPolicy } from '~/policies/PositionCandidateEvaluationPolicy'
import type { PositionCandidate, PositionCandidateEvaluation, PositionShow } from '~/repositories/resources'
import { POSITION_STATE, ROLE } from '~/types/enums'

const { user } = vi.hoisted(() => ({
  user: { value: { id: 1, companyRole: 'hiringManager' } },
}))

mockNuxtImport('useAuth', () => () => ({ user: ref(user.value) }))

function position(state: POSITION_STATE): PositionShow {
  return { id: 5, state } as PositionShow
}

const positionCandidate = { id: 3, positionId: 5 } as PositionCandidate
const evaluation = { id: 7, positionCandidateId: 3, userId: 1, creatorId: 2 } as PositionCandidateEvaluation

describe('position candidate evaluation policy', () => {
  const policy = new PositionCandidateEvaluationPolicy()

  it('allows a hiring manager to store and fill an evaluation only on an opened position', () => {
    user.value = { id: 1, companyRole: ROLE.HIRING_MANAGER }

    expect(policy.store(positionCandidate, position(POSITION_STATE.OPENED))).toBe(true)
    expect(policy.update(evaluation, positionCandidate, position(POSITION_STATE.OPENED))).toBe(true)

    expect(policy.store(positionCandidate, position(POSITION_STATE.CLOSED))).toBe(false)
    expect(policy.update(evaluation, positionCandidate, position(POSITION_STATE.CLOSED))).toBe(false)
  })

  it('allows any user to fill an evaluation requested from them', () => {
    user.value = { id: 1, companyRole: ROLE.RECRUITER }

    expect(policy.update(evaluation, positionCandidate, position(POSITION_STATE.OPENED))).toBe(true)

    user.value = { id: 2, companyRole: ROLE.HIRING_MANAGER }

    expect(policy.update(evaluation, positionCandidate, position(POSITION_STATE.OPENED))).toBe(false)
  })
})
