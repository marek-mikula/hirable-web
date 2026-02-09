import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import CancelModal from '~/components/position/detail/CancelModal.vue'
import type { PositionShow } from '~/repositories/resources'
import type { PositionDetailCancelModalExpose } from '~/types/components/position/detail/cancelModal.types'
import { POSITION_STATE } from '~/types/enums'

const { cancelPosition } = vi.hoisted(() => ({
  cancelPosition: vi.fn(() => Promise.resolve({ _data: { data: null } })),
}))

mockNuxtImport('useApi', () => () => ({
  position: {
    cancel: cancelPosition,
  },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
}))

async function openModal(): Promise<VueWrapper> {
  const wrapper = await mountSuspended(CancelModal)

  ;(wrapper.vm as unknown as PositionDetailCancelModalExpose).open({ id: 3, state: POSITION_STATE.OPENED } as PositionShow)
  await flushPromises()

  return wrapper
}

describe('position detail cancel modal', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('cancels the position with the given reason and emits cancel', async () => {
    const wrapper = await openModal()

    await wrapper.findComponent({ name: 'FormTextarea' }).find('textarea').setValue('The budget has been canceled.')
    await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
    await flushPromises()

    expect(cancelPosition).toHaveBeenCalledWith(3, { reason: 'The budget has been canceled.' })
    expect(wrapper.emitted('cancel')).toHaveLength(1)
  })
})
