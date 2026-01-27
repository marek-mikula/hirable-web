import { mockNuxtImport } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { PublicationChannelPolicy } from '~/policies/PublicationChannelPolicy'
import type { PublicationChannel } from '~/repositories/resources'
import { ROLE } from '~/types/enums'

const { user } = vi.hoisted(() => ({
  user: { value: null as { companyRole: string } | null },
}))

mockNuxtImport('useAuth', () => () => ({ user: ref(user.value) }))

function publicationChannel(isCustom: boolean): PublicationChannel {
  return { id: 1, key: isCustom ? null : 'facebook', name: 'Facebook', isCustom }
}

describe('publication channel policy', () => {
  const policy = new PublicationChannelPolicy()

  it('allows managing custom channels to company admins only', () => {
    user.value = { companyRole: ROLE.ADMIN }

    expect(policy.index()).toBe(true)
    expect(policy.store()).toBe(true)
    expect(policy.update(publicationChannel(true))).toBe(true)
    expect(policy.delete(publicationChannel(true))).toBe(true)

    user.value = { companyRole: ROLE.RECRUITER }

    expect(policy.index()).toBe(false)
    expect(policy.store()).toBe(false)
    expect(policy.update(publicationChannel(true))).toBe(false)
  })

  it('denies managing system channels', () => {
    user.value = { companyRole: ROLE.ADMIN }

    expect(policy.update(publicationChannel(false))).toBe(false)
    expect(policy.delete(publicationChannel(false))).toBe(false)
  })

  it('denies a guest', () => {
    user.value = null

    expect(policy.index()).toBe(false)
  })
})
