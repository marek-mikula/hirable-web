import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Actions from '~/components/advertisement/Actions.vue'
import type { AdvertisementShow } from '~/repositories/resources'
import { ADVERTISEMENT_STATE } from '~/types/enums'
import { advertisementShow, position } from './fixtures'

const { publishAdvertisement, pauseAdvertisement, deleteAdvertisement, confirm } = vi.hoisted(() => ({
  publishAdvertisement: vi.fn(),
  pauseAdvertisement: vi.fn(),
  deleteAdvertisement: vi.fn(() => Promise.resolve({ _data: { data: null } })),
  confirm: vi.fn(() => Promise.resolve(true)),
}))

mockNuxtImport('useApi', () => () => ({
  advertisement: {
    publish: publishAdvertisement,
    pause: pauseAdvertisement,
    delete: deleteAdvertisement,
  },
}))

mockNuxtImport('usePolicy', () => () => ({
  advertisement: {
    show: () => true,
    update: () => true,
    delete: () => true,
    publish: (advertisement: AdvertisementShow) => advertisement.state !== ADVERTISEMENT_STATE.ACTIVE,
    pause: (advertisement: AdvertisementShow) => advertisement.state === ADVERTISEMENT_STATE.ACTIVE,
  },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
}))

mockNuxtImport('useModalConfirm', () => () => ({
  showConfirmModalPromise: confirm,
}))

function mountActions(advertisement: AdvertisementShow): Promise<VueWrapper> {
  return mountSuspended(Actions, {
    props: { advertisement, position: position() },
  })
}

describe('advertisement actions', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('publishes a draft and emits the updated advertisement', async () => {
    const published = advertisementShow({ state: ADVERTISEMENT_STATE.ACTIVE })
    publishAdvertisement.mockResolvedValueOnce({ _data: { data: { advertisement: published } } })

    const wrapper = await mountActions(advertisementShow())
    const buttons = wrapper.findAllComponents({ name: 'CommonButton' })

    expect(buttons).toHaveLength(4)

    await buttons[2]!.trigger('click')
    await flushPromises()

    expect(publishAdvertisement).toHaveBeenCalledWith(3, 10)
    expect(wrapper.emitted('update')).toEqual([[published]])
  })

  it('pauses an active advertisement', async () => {
    const paused = advertisementShow({ state: ADVERTISEMENT_STATE.PAUSED })
    pauseAdvertisement.mockResolvedValueOnce({ _data: { data: { advertisement: paused } } })

    const wrapper = await mountActions(advertisementShow({ state: ADVERTISEMENT_STATE.ACTIVE }))

    await wrapper.findAllComponents({ name: 'CommonButton' })[2]!.trigger('click')
    await flushPromises()

    expect(pauseAdvertisement).toHaveBeenCalledWith(3, 10)
    expect(wrapper.emitted('update')).toEqual([[paused]])
  })

  it('deletes the advertisement only after confirmation', async () => {
    const advertisement = advertisementShow()
    const wrapper = await mountActions(advertisement)
    const deleteButton = wrapper.findAllComponents({ name: 'CommonButton' })[3]!

    confirm.mockResolvedValueOnce(false)
    await deleteButton.trigger('click')
    await flushPromises()

    expect(deleteAdvertisement).not.toHaveBeenCalled()

    await deleteButton.trigger('click')
    await flushPromises()

    expect(deleteAdvertisement).toHaveBeenCalledWith(3, 10)
    expect(wrapper.emitted('delete')).toEqual([[advertisement]])
  })

  it('emits show and edit', async () => {
    const advertisement = advertisementShow()
    const wrapper = await mountActions(advertisement)
    const buttons = wrapper.findAllComponents({ name: 'CommonButton' })

    await buttons[0]!.trigger('click')
    await buttons[1]!.trigger('click')

    expect(wrapper.emitted('show')).toEqual([[advertisement]])
    expect(wrapper.emitted('edit')).toEqual([[advertisement]])
  })
})
