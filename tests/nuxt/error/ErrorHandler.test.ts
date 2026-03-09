import { mockNuxtImport } from '@nuxt/test-utils/runtime'
import { FetchError } from 'ofetch'
import { describe, expect, it, vi } from 'vitest'
import { errorHandler } from '~/error/ErrorHandler'
import { RESPONSE_CODE } from '~/types/enums'

const { toastError, commonError } = vi.hoisted(() => ({
  toastError: vi.fn(() => Promise.resolve()),
  commonError: vi.fn(() => Promise.resolve()),
}))

mockNuxtImport('useToaster', () => () => ({
  error: toastError,
  commonError,
}))

function responseError(code: RESPONSE_CODE): FetchError {
  const error = new FetchError('Request failed')
  error.response = { _data: { code } } as never

  return error
}

describe('error handler', () => {
  it('tells the user that the AI service failed', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)

    await errorHandler.handle(responseError(RESPONSE_CODE.AI_SERVICE_FAILED))

    expect(toastError).toHaveBeenCalledWith({ title: 'toast.common.aiServiceFailed' })
    expect(commonError).not.toHaveBeenCalled()
  })

  it('shows the common error for a server error', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined)

    await errorHandler.handle(responseError(RESPONSE_CODE.SERVER_ERROR))

    expect(commonError).toHaveBeenCalledOnce()
  })
})
