import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { ComponentPublicInstance } from 'vue'
import StoreModal from '~/components/candidate/StoreModal.vue'
import type { StoreData } from '~/repositories/candidate/inputs'
import type { Position } from '~/repositories/resources'

const { storeCandidate } = vi.hoisted(() => ({
  storeCandidate: vi.fn((_data: StoreData) => Promise.resolve()),
}))

mockNuxtImport('useApi', () => () => ({
  candidate: {
    store: storeCandidate,
  },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
}))

mockNuxtImport('useDataCollector', () => () => ({
  collect: (data: StoreData) => ({ ...data }),
}))

function mountModal(position?: Position): Promise<VueWrapper> {
  return mountSuspended(StoreModal, {
    props: { open: false, position },
  })
}

async function submitForm(wrapper: VueWrapper): Promise<void> {
  await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
  await flushPromises()
}

describe('candidate store modal', () => {
  afterEach(() => {
    storeCandidate.mockClear()
  })

  it('sends the position after the modal is closed and opened again', async () => {
    const wrapper = await mountModal({ id: 7, name: 'Developer' } as Position)

    await wrapper.setProps({ open: true })
    await wrapper.setProps({ open: false })
    const modal = wrapper.findComponent({ name: 'CommonModal' }).vm as ComponentPublicInstance
    modal.$emit('hidden')
    await wrapper.setProps({ open: true })
    await flushPromises()

    await submitForm(wrapper)

    expect(storeCandidate).toHaveBeenCalledWith(expect.objectContaining({ positionId: 7 }))
  })

  it('sends no channel when the user leaves it empty', async () => {
    const wrapper = await mountModal()

    await wrapper.setProps({ open: true })
    await flushPromises()

    await submitForm(wrapper)

    expect(storeCandidate).toHaveBeenCalledWith(expect.objectContaining({ channel: null }))
  })

  it('sends no position when the modal has none', async () => {
    const wrapper = await mountModal()

    await wrapper.setProps({ open: true })
    await flushPromises()

    await submitForm(wrapper)

    expect(storeCandidate).toHaveBeenCalledWith(expect.objectContaining({ positionId: null }))
  })
})
