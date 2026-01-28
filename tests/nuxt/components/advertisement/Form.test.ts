import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Form from '~/components/advertisement/Form.vue'
import type { AdvertisementShow } from '~/repositories/resources'
import type { FormObject } from '~/types/common'
import { advertisementPublication, advertisementShow, position } from './fixtures'

const { storeAdvertisement, updateAdvertisement, navigate } = vi.hoisted(() => ({
  navigate: vi.fn((_path: string) => Promise.resolve()),
  storeAdvertisement: vi.fn((_positionId: number, _data: FormObject) => Promise.resolve({ _data: { data: { advertisement: {} } } })),
  updateAdvertisement: vi.fn((_positionId: number, _id: number, _data: FormObject) => Promise.resolve({ _data: { data: { advertisement: {} } } })),
}))

mockNuxtImport('useApi', () => () => ({
  advertisement: {
    store: storeAdvertisement,
    update: updateAdvertisement,
  },
}))

mockNuxtImport('navigateTo', () => navigate)

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
}))

mockNuxtImport('useDataCollector', () => () => ({
  collect: (data: FormObject) => ({ ...data }),
}))

async function mountForm(advertisement?: AdvertisementShow): Promise<VueWrapper> {
  return mountSuspended(Form, {
    props: { position: position(), advertisement },
  })
}

async function submitForm(wrapper: VueWrapper): Promise<void> {
  await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
  await flushPromises()
}

describe('advertisement form', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('stores a new advertisement inheriting the share settings from the position', async () => {
    const wrapper = await mountForm()

    await submitForm(wrapper)

    expect(storeAdvertisement).toHaveBeenCalledWith(3, expect.objectContaining({
      shareSalary: null,
      shareContact: null,
      image: null,
      publish: false,
    }))
    expect(navigate).toHaveBeenCalledWith('/positions/3/advertisements')
  })

  it('stores and publishes a new advertisement with the publish button', async () => {
    const wrapper = await mountForm()

    const publishButton = wrapper.find('button[value="publish"]').element
    wrapper.find('form').element.dispatchEvent(new SubmitEvent('submit', { submitter: publishButton as HTMLElement, cancelable: true }))
    await flushPromises()

    expect(storeAdvertisement).toHaveBeenCalledWith(3, expect.objectContaining({
      publish: true,
    }))
  })

  it('updates the advertisement with its current values', async () => {
    const wrapper = await mountForm(advertisementShow({
      title: 'Tester',
      validFrom: '2026-11-01',
      validTo: '2026-11-30',
      shareSalary: false,
      shareContact: true,
    }))

    await submitForm(wrapper)

    expect(updateAdvertisement).toHaveBeenCalledWith(3, 10, expect.objectContaining({
      title: 'Tester',
      content: '<p>Join us</p>',
      validFrom: '2026-11-01',
      validTo: '2026-11-30',
      shareSalary: false,
      shareContact: true,
    }))
    expect(navigate).toHaveBeenCalledWith('/positions/3/advertisements')
  })

  it('shows the position value in the inherit option', async () => {
    const wrapper = await mountForm()

    expect(wrapper.findAllComponents({ name: 'FormSelect' })[0]!.props('options')).toContainEqual(expect.objectContaining({
      label: 'By position (Yes)',
    }))
  })

  it('sends the publications of the advertisement with their ids', async () => {
    const wrapper = await mountForm(advertisementShow({
      publications: [advertisementPublication({ label: 'Group Brno', validTo: '2026-12-31' })],
    }))

    await submitForm(wrapper)

    expect(updateAdvertisement).toHaveBeenCalledWith(3, 10, expect.objectContaining({
      publications: [{ id: 20, channel: 'Facebook', label: 'Group Brno', validFrom: null, validTo: '2026-12-31' }],
    }))
  })
})
