import { mockNuxtImport } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { PositionCandidatePolicy } from '~/policies/PositionCandidatePolicy'
import type { PositionCandidate, PositionShow } from '~/repositories/resources'
import { POSITION_STATE, ROLE } from '~/types/enums'

const { user, canUpdatePosition } = vi.hoisted(() => ({
  user: { value: null as { id: number, companyRole: string } | null },
  canUpdatePosition: { value: true },
}))

mockNuxtImport('useAuth', () => () => ({ user: ref(user.value) }))

mockNuxtImport('usePolicy', () => () => ({
  position: {
    show: () => true,
    update: () => canUpdatePosition.value,
  },
}))

function position(state: POSITION_STATE = POSITION_STATE.OPENED): PositionShow {
  return { id: 5, state } as PositionShow
}

function positionCandidate(positionId: number = 5): PositionCandidate {
  return { id: 3, positionId } as PositionCandidate
}

describe('position candidate policy', () => {
  const policy = new PositionCandidatePolicy()

  it('allows a hiring manager to set priority on an opened position', () => {
    user.value = { id: 1, companyRole: ROLE.HIRING_MANAGER }

    expect(policy.setPriority(positionCandidate(), position())).toBe(true)
  })

  it('denies setting priority to other roles, on another position or on a position that is not opened', () => {
    user.value = { id: 1, companyRole: ROLE.RECRUITER }
    expect(policy.setPriority(positionCandidate(), position())).toBe(false)

    user.value = { id: 1, companyRole: ROLE.HIRING_MANAGER }
    expect(policy.setPriority(positionCandidate(99), position())).toBe(false)
    expect(policy.setPriority(positionCandidate(), position(POSITION_STATE.CLOSED))).toBe(false)

    user.value = null
    expect(policy.setPriority(positionCandidate(), position())).toBe(false)
  })

  it('allows listing and showing candidates of opened, closed and canceled positions', () => {
    for (const state of [POSITION_STATE.OPENED, POSITION_STATE.CLOSED, POSITION_STATE.CANCELED]) {
      expect(policy.index(position(state))).toBe(true)
      expect(policy.show(positionCandidate(), position(state))).toBe(true)
    }

    expect(policy.index(position(POSITION_STATE.DRAFT))).toBe(false)
  })

  it('does not allow updating candidates of a closed position', () => {
    expect(policy.update(positionCandidate(), position(POSITION_STATE.CLOSED))).toBe(false)
  })

  it('allows assigning a candidate only to an opened position the user can update', () => {
    canUpdatePosition.value = true
    expect(policy.store(position())).toBe(true)
    expect(policy.store(position(POSITION_STATE.DRAFT))).toBe(false)
    expect(policy.store(position(POSITION_STATE.CLOSED))).toBe(false)

    canUpdatePosition.value = false
    expect(policy.store(position())).toBe(false)
  })

  it('allows retrying only a failed AI evaluation of a candidate the user can update', () => {
    const failedPositionCandidate: PositionCandidate = { ...positionCandidate(), scoreFailedAt: '2026-11-15T10:00:00+01:00' }

    canUpdatePosition.value = true
    expect(policy.retryScore(failedPositionCandidate, position())).toBe(true)
    expect(policy.retryScore({ ...positionCandidate(), scoreFailedAt: null }, position())).toBe(false)
    expect(policy.retryScore(failedPositionCandidate, position(POSITION_STATE.CLOSED))).toBe(false)

    canUpdatePosition.value = false
    expect(policy.retryScore(failedPositionCandidate, position())).toBe(false)
  })
})
