import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import Failed from '~/components/position/candidate/score/Failed.vue'
import type { PositionCandidate, PositionShow } from '~/repositories/resources'

const { retryScore, canRetry } = vi.hoisted(() => ({
  retryScore: vi.fn((_positionId: number, _id: number) => Promise.resolve({ _data: { data: { positionCandidate: { id: 3, scoreFailedAt: null } } } })),
  canRetry: { value: true },
}))

mockNuxtImport('useApi', () => () => ({
  positionCandidate: {
    retryScore,
  },
}))

mockNuxtImport('usePolicy', () => () => ({
  positionCandidate: {
    retryScore: () => canRetry.value,
  },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
}))

function mountFailed(disableRetry: boolean = false) {
  return mountSuspended(Failed, {
    props: {
      position: { id: 5 } as PositionShow,
      positionCandidate: { id: 3, positionId: 5, scoreFailedAt: '2026-11-15T10:00:00+01:00' } as PositionCandidate,
      disableRetry,
    },
  })
}

describe('failed position candidate score', () => {
  it('retries the AI evaluation and emits the updated position candidate', async () => {
    canRetry.value = true
    const wrapper = await mountFailed()

    expect(wrapper.text()).toContain('The AI evaluation of the candidate failed.')

    await wrapper.findComponent({ name: 'CommonButton' }).trigger('click')
    await flushPromises()

    expect(retryScore).toHaveBeenCalledWith(5, 3)
    expect(wrapper.emitted('retry')).toEqual([[{ id: 3, scoreFailedAt: null }]])
  })

  it('hides the retry button when the user cannot retry or retrying is disabled', async () => {
    canRetry.value = false
    expect((await mountFailed()).findComponent({ name: 'CommonButton' }).exists()).toBe(false)

    canRetry.value = true
    expect((await mountFailed(true)).findComponent({ name: 'CommonButton' }).exists()).toBe(false)
  })
})
