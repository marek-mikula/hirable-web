import { mockNuxtImport } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { CandidatePolicy } from '~/policies/CandidatePolicy'
import type { Candidate } from '~/repositories/resources'

const { user, canStorePosition } = vi.hoisted(() => ({
  user: { value: null as { id: number, companyId: number } | null },
  canStorePosition: { value: true },
}))

mockNuxtImport('useAuth', () => () => ({ user: ref(user.value) }))

mockNuxtImport('usePolicy', () => () => ({
  position: {
    store: () => canStorePosition.value,
  },
}))

function candidate(companyId: number = 1): Candidate {
  return { id: 3, companyId } as Candidate
}

describe('candidate policy', () => {
  const policy = new CandidatePolicy()

  it('allows assigning a company candidate to a position by a user who can manage positions', () => {
    user.value = { id: 1, companyId: 1 }
    canStorePosition.value = true

    expect(policy.assignToPosition(candidate())).toBe(true)
  })

  it('denies assigning a candidate of another company or by a user who cannot manage positions', () => {
    user.value = { id: 1, companyId: 1 }
    canStorePosition.value = true
    expect(policy.assignToPosition(candidate(2))).toBe(false)

    canStorePosition.value = false
    expect(policy.assignToPosition(candidate())).toBe(false)

    user.value = null
    canStorePosition.value = true
    expect(policy.assignToPosition(candidate())).toBe(false)
  })
})
