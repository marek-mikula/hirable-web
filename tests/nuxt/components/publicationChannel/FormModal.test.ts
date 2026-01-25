import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import FormModal from '~/components/publicationChannel/FormModal.vue'
import type { PublicationChannel } from '~/repositories/resources'
import type { StoreData } from '~/repositories/publicationChannel/inputs'
import type { PublicationChannelFormModalExpose } from '~/types/components/publicationChannel/formModal.types'

const channel: PublicationChannel = { id: 5, key: null, name: 'Kariérní web', isCustom: true }

const { storeChannel, updateChannel } = vi.hoisted(() => ({
  storeChannel: vi.fn((_data: StoreData) => Promise.resolve({ _data: { data: { publicationChannel: { id: 6, key: null, name: 'Nové', isCustom: true } } } })),
  updateChannel: vi.fn((_id: number, _data: StoreData) => Promise.resolve({ _data: { data: { publicationChannel: { id: 5, key: null, name: 'Přejmenované', isCustom: true } } } })),
}))

mockNuxtImport('useApi', () => () => ({
  publicationChannel: {
    store: storeChannel,
    update: updateChannel,
  },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
}))

async function openModal(publicationChannel?: PublicationChannel): Promise<VueWrapper> {
  const wrapper = await mountSuspended(FormModal)

  ;(wrapper.vm as unknown as PublicationChannelFormModalExpose).open(publicationChannel)
  await flushPromises()

  return wrapper
}

async function submit(wrapper: VueWrapper, name: string): Promise<void> {
  await wrapper.findComponent({ name: 'FormInput' }).find('input').setValue(name)
  await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
  await flushPromises()
}

describe('publication channel form modal', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('stores a new publication channel', async () => {
    const wrapper = await openModal()

    await submit(wrapper, 'Nové')

    expect(storeChannel).toHaveBeenCalledWith({ name: 'Nové' })
    expect(updateChannel).not.toHaveBeenCalled()
    expect(wrapper.emitted('store')).toHaveLength(1)
  })

  it('renames an existing publication channel', async () => {
    const wrapper = await openModal(channel)

    expect(wrapper.findComponent({ name: 'FormInput' }).props('modelValue')).toBe('Kariérní web')

    await submit(wrapper, 'Přejmenované')

    expect(updateChannel).toHaveBeenCalledWith(5, { name: 'Přejmenované' })
    expect(storeChannel).not.toHaveBeenCalled()
    expect(wrapper.emitted('update')).toHaveLength(1)
  })
})
