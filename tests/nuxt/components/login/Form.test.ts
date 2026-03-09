import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { FetchError } from 'ofetch'
import { describe, expect, it, vi } from 'vitest'
import type { ComponentPublicInstance } from 'vue'
import Form from '~/components/login/Form.vue'
import { RESPONSE_CODE } from '~/types/enums'

const { login } = vi.hoisted(() => ({
  login: vi.fn(() => Promise.resolve({})),
}))

mockNuxtImport('useApi', () => () => ({
  auth: {
    login,
  },
}))

mockNuxtImport('useToaster', () => () => ({
  error: () => Promise.resolve(),
}))

describe('login form', () => {
  it('offers to resend the verification link when the e-mail is not verified', async () => {
    const error = new FetchError('Email verification needed')
    error.response = { _data: { code: RESPONSE_CODE.EMAIL_VERIFICATION_NEEDED } } as never
    login.mockRejectedValueOnce(error)

    const wrapper = await mountSuspended(Form, {
      props: { backlink: null },
    })

    ;(wrapper.findAllComponents({ name: 'FormInput' })[0]!.vm as ComponentPublicInstance).$emit('update:modelValue', 'jan@example.com')
    await flushPromises()

    expect(wrapper.findComponent({ name: 'VerificationResendAlert' }).exists()).toBe(false)

    await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
    await flushPromises()

    const alert = wrapper.findComponent({ name: 'VerificationResendAlert' })

    expect(alert.exists()).toBe(true)
    expect(alert.props('email')).toBe('jan@example.com')
  })
})
