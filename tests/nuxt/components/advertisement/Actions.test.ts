import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { FetchError } from 'ofetch'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Actions from '~/components/advertisement/Actions.vue'
import type { Advertisement } from '~/repositories/resources'
import { ADVERTISEMENT_STATE, RESPONSE_CODE } from '~/types/enums'
import { advertisementList, advertisementShow, position } from './fixtures'

const { publishAdvertisement, pauseAdvertisement, deleteAdvertisement, confirm, toastError } = vi.hoisted(() => ({
  publishAdvertisement: vi.fn(),
  pauseAdvertisement: vi.fn(),
  deleteAdvertisement: vi.fn(() => Promise.resolve({ _data: { data: null } })),
  confirm: vi.fn(() => Promise.resolve(true)),
  toastError: vi.fn(() => Promise.resolve()),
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
    update: () => true,
    delete: () => true,
    publish: (advertisement: Advertisement) => advertisement.state !== ADVERTISEMENT_STATE.ACTIVE,
    pause: (advertisement: Advertisement) => advertisement.state === ADVERTISEMENT_STATE.ACTIVE,
  },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
  error: toastError,
}))

mockNuxtImport('useModalConfirm', () => () => ({
  showConfirmModalPromise: confirm,
}))

function mountActions(advertisement: Advertisement): Promise<VueWrapper> {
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

    const wrapper = await mountActions(advertisementList())
    const buttons = wrapper.findAllComponents({ name: 'CommonButton' })

    expect(buttons).toHaveLength(3)

    await buttons[1]!.trigger('click')
    await flushPromises()

    expect(publishAdvertisement).toHaveBeenCalledWith(3, 10)
    expect(wrapper.emitted('update')).toEqual([[published]])
  })

  it('shows an error when publishing an advertisement without publications', async () => {
    const error = new FetchError('Invalid content')
    error.response = { _data: { code: RESPONSE_CODE.INVALID_CONTENT, data: { errors: { publications: ['Error'] } } } } as never
    publishAdvertisement.mockRejectedValueOnce(error)

    const wrapper = await mountActions(advertisementList())

    await wrapper.findAllComponents({ name: 'CommonButton' })[1]!.trigger('click')
    await flushPromises()

    expect(toastError).toHaveBeenCalledWith({ title: 'toast.advertisement.publishWithoutPublications' })
    expect(wrapper.emitted('update')).toBeUndefined()
  })

  it('pauses an active advertisement', async () => {
    const paused = advertisementShow({ state: ADVERTISEMENT_STATE.PAUSED })
    pauseAdvertisement.mockResolvedValueOnce({ _data: { data: { advertisement: paused } } })

    const wrapper = await mountActions(advertisementList({ state: ADVERTISEMENT_STATE.ACTIVE }))

    await wrapper.findAllComponents({ name: 'CommonButton' })[1]!.trigger('click')
    await flushPromises()

    expect(pauseAdvertisement).toHaveBeenCalledWith(3, 10)
    expect(wrapper.emitted('update')).toEqual([[paused]])
  })

  it('deletes the advertisement only after confirmation', async () => {
    const advertisement = advertisementList()
    const wrapper = await mountActions(advertisement)
    const deleteButton = wrapper.findAllComponents({ name: 'CommonButton' })[2]!

    confirm.mockResolvedValueOnce(false)
    await deleteButton.trigger('click')
    await flushPromises()

    expect(deleteAdvertisement).not.toHaveBeenCalled()

    await deleteButton.trigger('click')
    await flushPromises()

    expect(deleteAdvertisement).toHaveBeenCalledWith(3, 10)
    expect(wrapper.emitted('delete')).toEqual([[advertisement]])
  })

  it('emits edit', async () => {
    const advertisement = advertisementList()
    const wrapper = await mountActions(advertisement)

    await wrapper.findAllComponents({ name: 'CommonButton' })[0]!.trigger('click')

    expect(wrapper.emitted('edit')).toEqual([[advertisement]])
  })
})
