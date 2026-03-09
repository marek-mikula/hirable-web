import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { FetchError } from 'ofetch'
import { describe, expect, it, vi } from 'vitest'
import VerifyEmail from '~/components/verification/VerifyEmail.vue'
import { RESPONSE_CODE } from '~/types/enums'

const { verifyEmail } = vi.hoisted(() => ({
  verifyEmail: vi.fn((_token: string) => Promise.resolve({})),
}))

mockNuxtImport('useApi', () => () => ({
  verification: {
    verifyEmail,
  },
}))

describe('verify email', () => {
  it('verifies the e-mail by the token', async () => {
    const wrapper = await mountSuspended(VerifyEmail, {
      props: { token: 'secret' },
    })
    await flushPromises()

    expect(verifyEmail).toHaveBeenCalledWith('secret')
    expect(wrapper.text()).toContain('Your e-mail address has been verified.')
  })

  it('shows an error for an invalid token', async () => {
    const error = new FetchError('Token invalid')
    error.response = { _data: { code: RESPONSE_CODE.TOKEN_INVALID } } as never
    verifyEmail.mockRejectedValueOnce(error)

    const wrapper = await mountSuspended(VerifyEmail, {
      props: { token: 'used' },
    })
    await flushPromises()

    expect(wrapper.text()).toContain('The verification link is invalid or has expired.')
  })
})
