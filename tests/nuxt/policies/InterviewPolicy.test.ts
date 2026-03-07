import { mockNuxtImport } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { InterviewPolicy } from '~/policies/InterviewPolicy'
import type { Interview, PositionCandidate, PositionShow, User } from '~/repositories/resources'
import { POSITION_STATE, ROLE } from '~/types/enums'

const { user, canUpdateCandidate } = vi.hoisted(() => ({
  user: { value: { id: 1, companyRole: 'hiringManager' } },
  canUpdateCandidate: { value: false },
}))

mockNuxtImport('useAuth', () => () => ({ user: ref(user.value) }))
mockNuxtImport('usePolicy', () => () => ({
  positionCandidate: {
    show: () => true,
    update: () => canUpdateCandidate.value,
  },
}))

function position(state: POSITION_STATE): PositionShow {
  return { id: 5, state } as PositionShow
}

const positionCandidate = { id: 3, positionId: 5 } as PositionCandidate

function interview(authorId: number, currentVersionId: number | null = 10, isLocked: boolean = false): Interview {
  return { id: 7, currentVersionId, isLocked, user: { id: authorId } as User } as Interview
}

describe('interview policy', () => {
  const policy = new InterviewPolicy()

  it('lets hiring managers generate structures and edit only their own ones', () => {
    user.value = { id: 1, companyRole: ROLE.HIRING_MANAGER }
    canUpdateCandidate.value = false

    expect(policy.store(positionCandidate, position(POSITION_STATE.OPENED))).toBe(true)
    expect(policy.update(interview(1), positionCandidate, position(POSITION_STATE.OPENED))).toBe(true)
    expect(policy.update(interview(2), positionCandidate, position(POSITION_STATE.OPENED))).toBe(false)
    expect(policy.store(positionCandidate, position(POSITION_STATE.CLOSED))).toBe(false)
  })

  it('lets only recruiters delete a locked structure', () => {
    user.value = { id: 1, companyRole: ROLE.HIRING_MANAGER }
    canUpdateCandidate.value = false

    expect(policy.delete(interview(1), positionCandidate, position(POSITION_STATE.OPENED))).toBe(true)
    expect(policy.delete(interview(1, 10, true), positionCandidate, position(POSITION_STATE.OPENED))).toBe(false)

    user.value = { id: 2, companyRole: ROLE.RECRUITER }
    canUpdateCandidate.value = true

    expect(policy.delete(interview(1, 10, true), positionCandidate, position(POSITION_STATE.OPENED))).toBe(true)
  })

  it('lets recruiters manage all structures', () => {
    user.value = { id: 1, companyRole: ROLE.RECRUITER }
    canUpdateCandidate.value = true

    expect(policy.update(interview(2), positionCandidate, position(POSITION_STATE.OPENED))).toBe(true)
    expect(policy.delete(interview(2), positionCandidate, position(POSITION_STATE.OPENED))).toBe(true)
  })

  it('allows scorecards only for structures with a current version', () => {
    user.value = { id: 1, companyRole: ROLE.HIRING_MANAGER }

    expect(policy.score(interview(2), positionCandidate, position(POSITION_STATE.OPENED))).toBe(true)
    expect(policy.score(interview(2, null), positionCandidate, position(POSITION_STATE.OPENED))).toBe(false)
  })
})
