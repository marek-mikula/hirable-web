import { describe, expect, it } from 'vitest'
import { createError } from '#imports'
import { useRequiredAsyncData } from '~/composables/useRequiredAsyncData'

describe('useRequiredAsyncData', () => {
  it('returns the loaded data', async () => {
    const { data } = await useRequiredAsyncData('required-async-data-success', () => Promise.resolve({ id: 1 }))

    expect(data.value).toEqual({ id: 1 })
  })

  it('throws a fatal error with the status and data of the failed request', async () => {
    const failingHandler = () => Promise.reject(createError({ status: 403, data: { code: 'TOKEN_INVALID' } }))

    await expect(useRequiredAsyncData('required-async-data-failure', failingHandler)).rejects.toMatchObject({
      fatal: true,
      status: 403,
      data: { code: 'TOKEN_INVALID' },
    })
  })
})
