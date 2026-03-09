import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { FetchError } from 'ofetch'
import { describe, expect, it, vi } from 'vitest'
import ResendAlert from '~/components/verification/ResendAlert.vue'
import { RESPONSE_CODE } from '~/types/enums'

const { resendEmail, toastSuccess, toastError } = vi.hoisted(() => ({
  resendEmail: vi.fn((_data: { email: string }) => Promise.resolve({})),
  toastSuccess: vi.fn(() => Promise.resolve()),
  toastError: vi.fn(() => Promise.resolve()),
}))

mockNuxtImport('useApi', () => () => ({
  verification: {
    resendEmail,
  },
}))

mockNuxtImport('useToaster', () => () => ({
  success: toastSuccess,
  error: toastError,
}))

describe('verification resend alert', () => {
  it('sends a new verification link to the e-mail', async () => {
    const wrapper = await mountSuspended(ResendAlert, {
      props: { email: 'jan@example.com' },
    })

    expect(wrapper.text()).toContain('jan@example.com')

    await wrapper.find('button').trigger('click')
    await flushPromises()

    expect(resendEmail).toHaveBeenCalledWith({ email: 'jan@example.com' })
    expect(toastSuccess).toHaveBeenCalledWith({ title: 'toast.verification.resent' })
  })

  it('tells the user that a link has been sent recently', async () => {
    const error = new FetchError('Already requested')
    error.response = { _data: { code: RESPONSE_CODE.VERIFICATION_ALREADY_REQUESTED } } as never
    resendEmail.mockRejectedValueOnce(error)

    const wrapper = await mountSuspended(ResendAlert, {
      props: { email: 'jan@example.com' },
    })

    await wrapper.find('button').trigger('click')
    await flushPromises()

    expect(toastError).toHaveBeenCalledWith({ title: 'toast.verification.alreadyRequested' })
  })
})
