import { mockNuxtImport } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { PositionPolicy } from '~/policies/PositionPolicy'
import type { PositionShow } from '~/repositories/resources'
import { POSITION_STATE, ROLE } from '~/types/enums'

const { user } = vi.hoisted(() => ({
  user: { value: { id: 1, companyId: 1, companyRole: 'recruiter' } },
}))

mockNuxtImport('useAuth', () => () => ({ user: ref(user.value) }))

function position(state: POSITION_STATE, overrides: Partial<PositionShow> = {}): PositionShow {
  return {
    id: 5,
    companyId: 1,
    state,
    owner: { id: 2 },
    hiringManagers: [],
    recruiters: [{ id: 1 }],
    approvals: [],
    ...overrides,
  } as unknown as PositionShow
}

describe('position policy', () => {
  const policy = new PositionPolicy()

  it.each([
    POSITION_STATE.OPENED,
    POSITION_STATE.CLOSED,
    POSITION_STATE.CANCELED,
  ])('shows the detail of a %s position to its recruiter', (state) => {
    user.value = { id: 1, companyId: 1, companyRole: ROLE.RECRUITER }

    expect(policy.showDetail(position(state))).toBe(true)
  })

  it.each([
    POSITION_STATE.DRAFT,
    POSITION_STATE.APPROVAL_PENDING,
    POSITION_STATE.APPROVAL_APPROVED,
  ])('does not show the detail of a %s position', (state) => {
    user.value = { id: 2, companyId: 1, companyRole: ROLE.RECRUITER }

    expect(policy.showDetail(position(state))).toBe(false)
  })

  it('does not show the detail to a user who is not on the position', () => {
    user.value = { id: 3, companyId: 1, companyRole: ROLE.RECRUITER }

    expect(policy.showDetail(position(POSITION_STATE.CLOSED))).toBe(false)
  })

  it('allows the owner and recruiters to close and cancel an opened position', () => {
    user.value = { id: 1, companyId: 1, companyRole: ROLE.RECRUITER }
    expect(policy.close(position(POSITION_STATE.OPENED))).toBe(true)
    expect(policy.cancel(position(POSITION_STATE.OPENED))).toBe(true)

    user.value = { id: 2, companyId: 1, companyRole: ROLE.RECRUITER }
    expect(policy.close(position(POSITION_STATE.OPENED))).toBe(true)

    user.value = { id: 3, companyId: 1, companyRole: ROLE.HIRING_MANAGER }
    expect(policy.close(position(POSITION_STATE.OPENED, { hiringManagers: [{ id: 3 }] } as Partial<PositionShow>))).toBe(false)

    user.value = { id: 2, companyId: 2, companyRole: ROLE.RECRUITER }
    expect(policy.close(position(POSITION_STATE.OPENED))).toBe(false)
  })

  it.each([
    POSITION_STATE.DRAFT,
    POSITION_STATE.CLOSED,
    POSITION_STATE.CANCELED,
  ])('does not allow to close or cancel a %s position', (state) => {
    user.value = { id: 2, companyId: 1, companyRole: ROLE.RECRUITER }

    expect(policy.close(position(state))).toBe(false)
    expect(policy.cancel(position(state))).toBe(false)
  })

  it('allows the owner and recruiters to reopen a closed or canceled position', () => {
    user.value = { id: 1, companyId: 1, companyRole: ROLE.RECRUITER }

    expect(policy.reopen(position(POSITION_STATE.CLOSED))).toBe(true)
    expect(policy.reopen(position(POSITION_STATE.CANCELED))).toBe(true)
    expect(policy.reopen(position(POSITION_STATE.OPENED))).toBe(false)

    user.value = { id: 3, companyId: 1, companyRole: ROLE.RECRUITER }
    expect(policy.reopen(position(POSITION_STATE.CLOSED))).toBe(false)
  })

  it('shows statistics of an opened or ended position to the owner and recruiters', () => {
    user.value = { id: 1, companyId: 1, companyRole: ROLE.RECRUITER }
    expect(policy.statistics(position(POSITION_STATE.OPENED))).toBe(true)
    expect(policy.statistics(position(POSITION_STATE.CLOSED))).toBe(true)
    expect(policy.statistics(position(POSITION_STATE.DRAFT))).toBe(false)

    user.value = { id: 2, companyId: 1, companyRole: ROLE.RECRUITER }
    expect(policy.statistics(position(POSITION_STATE.CANCELED))).toBe(true)

    user.value = { id: 3, companyId: 1, companyRole: ROLE.HIRING_MANAGER }
    expect(policy.statistics(position(POSITION_STATE.OPENED, { hiringManagers: [{ id: 3 }] } as Partial<PositionShow>))).toBe(false)
  })
})
