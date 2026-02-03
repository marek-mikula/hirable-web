import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { SparklesIcon } from '@heroicons/vue/24/outline'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import type { ComponentPublicInstance } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Form from '~/components/advertisement/Form.vue'
import type { Advertisement, AdvertisementShow } from '~/repositories/resources'
import type { FormObject } from '~/types/common'
import type { GenerateModalVersion } from '~/types/components/advertisement/generateModal.types'
import { ADVERTISEMENT_LENGTH, ADVERTISEMENT_STATE, ADVERTISEMENT_TONE, ADVERTISEMENT_VERSION_SOURCE } from '~/types/enums'
import { advertisementPublication, advertisementShow, position } from './fixtures'

const { storeAdvertisement, updateAdvertisement, publishAdvertisement, pauseAdvertisement, navigate } = vi.hoisted(() => ({
  navigate: vi.fn((_path: string) => Promise.resolve()),
  storeAdvertisement: vi.fn((_positionId: number, _data: FormObject) => Promise.resolve({ _data: { data: { advertisement: {} } } })),
  updateAdvertisement: vi.fn((_positionId: number, _id: number, _data: FormObject) => Promise.resolve({ _data: { data: { advertisement: {} } } })),
  publishAdvertisement: vi.fn((_positionId: number, _id: number) => Promise.resolve({ _data: { data: { advertisement: {} } } })),
  pauseAdvertisement: vi.fn((_positionId: number, _id: number) => Promise.resolve({ _data: { data: { advertisement: {} } } })),
}))

mockNuxtImport('useApi', () => () => ({
  advertisement: {
    store: storeAdvertisement,
    update: updateAdvertisement,
    publish: publishAdvertisement,
    pause: pauseAdvertisement,
    versions: () => Promise.resolve({ _data: { data: { advertisementVersions: [] } } }),
    generate: () => Promise.resolve({ _data: { data: { advertisement: { title: 'Generated', content: '<p>Generated</p>' } } } }),
  },
}))

mockNuxtImport('usePolicy', () => () => ({
  advertisement: {
    publish: (advertisement: Advertisement) => advertisement.state !== ADVERTISEMENT_STATE.ACTIVE,
    pause: (advertisement: Advertisement) => advertisement.state === ADVERTISEMENT_STATE.ACTIVE,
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

async function submitFormWith(wrapper: VueWrapper, action: string): Promise<void> {
  const button = wrapper.find(`button[value="${action}"]`).element
  wrapper.find('form').element.dispatchEvent(new SubmitEvent('submit', { submitter: button as HTMLElement, cancelable: true }))
  await flushPromises()
}

async function openGeneration(wrapper: VueWrapper): Promise<void> {
  await wrapper.findAllComponents({ name: 'CommonButton' }).find(button => button.props('icon') === SparklesIcon)!.trigger('click')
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

    await submitFormWith(wrapper, 'publish')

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
    expect(navigate).toHaveBeenCalledWith('/positions/3/advertisements/10')
  })

  it('saves and publishes a draft advertisement with the publish button', async () => {
    const wrapper = await mountForm(advertisementShow())

    expect(wrapper.find('button[value="pause"]').exists()).toBe(false)

    await submitFormWith(wrapper, 'publish')

    expect(updateAdvertisement).toHaveBeenCalledWith(3, 10, expect.any(Object))
    expect(publishAdvertisement).toHaveBeenCalledWith(3, 10)
    expect(updateAdvertisement.mock.invocationCallOrder[0]).toBeLessThan(publishAdvertisement.mock.invocationCallOrder[0]!)
    expect(navigate).toHaveBeenCalledWith('/positions/3/advertisements/10')
  })

  it('offers to publish a paused advertisement', async () => {
    const wrapper = await mountForm(advertisementShow({ state: ADVERTISEMENT_STATE.PAUSED }))

    expect(wrapper.find('button[value="publish"]').text()).toBe('Publish')
  })

  it('saves and pauses an active advertisement with the pause button', async () => {
    const wrapper = await mountForm(advertisementShow({ state: ADVERTISEMENT_STATE.ACTIVE }))

    expect(wrapper.find('button[value="publish"]').exists()).toBe(false)

    await submitFormWith(wrapper, 'pause')

    expect(updateAdvertisement).toHaveBeenCalledWith(3, 10, expect.any(Object))
    expect(pauseAdvertisement).toHaveBeenCalledWith(3, 10)
    expect(publishAdvertisement).not.toHaveBeenCalled()
  })

  it('only saves the advertisement with the save button', async () => {
    const wrapper = await mountForm(advertisementShow())

    await submitForm(wrapper)

    expect(updateAdvertisement).toHaveBeenCalled()
    expect(publishAdvertisement).not.toHaveBeenCalled()
    expect(pauseAdvertisement).not.toHaveBeenCalled()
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

  it('opens the AI generation with the current text of the advertisement', async () => {
    const wrapper = await mountForm(advertisementShow({ title: 'Tester', content: '<p>Join us</p>' }))

    await openGeneration(wrapper)

    expect(wrapper.findComponent({ name: 'AdvertisementGeneratePreview' }).props('versions')).toEqual([
      expect.objectContaining({ title: 'Tester', content: '<p>Join us</p>', source: 'current' }),
    ])
  })

  it('opens the AI generation from scratch when the advertisement has no text', async () => {
    const wrapper = await mountForm()

    await openGeneration(wrapper)

    expect(wrapper.findComponent({ name: 'AdvertisementGeneratePreview' }).props('versions')).toEqual([])
  })

  it('fills the title and text with the accepted AI version', async () => {
    const wrapper = await mountForm()

    const generateModal = wrapper.findComponent({ name: 'AdvertisementGenerateModal' }).vm as ComponentPublicInstance
    generateModal.$emit('accept', { title: 'Generated', content: '<p>Generated</p>' } satisfies Partial<GenerateModalVersion>)
    await flushPromises()
    await submitForm(wrapper)

    expect(storeAdvertisement).toHaveBeenCalledWith(3, expect.objectContaining({
      title: 'Generated',
      content: '<p>Generated</p>',
    }))
  })

  it('stores the generated versions of a new advertisement', async () => {
    const wrapper = await mountForm()
    const version: GenerateModalVersion = {
      id: null,
      source: ADVERTISEMENT_VERSION_SOURCE.GENERATED,
      tone: ADVERTISEMENT_TONE.FORMAL,
      length: ADVERTISEMENT_LENGTH.SHORT,
      message: 'Modern office',
      title: 'Generated',
      content: '<p>Generated</p>',
      user: null,
    }

    const generateModal = wrapper.findComponent({ name: 'AdvertisementGenerateModal' }).vm as ComponentPublicInstance
    generateModal.$emit('update:versions', [{ ...version, source: 'current' }, version])
    await flushPromises()
    await submitForm(wrapper)

    expect(storeAdvertisement).toHaveBeenCalledWith(3, expect.objectContaining({
      versions: [{
        source: ADVERTISEMENT_VERSION_SOURCE.GENERATED,
        tone: ADVERTISEMENT_TONE.FORMAL,
        length: ADVERTISEMENT_LENGTH.SHORT,
        message: 'Modern office',
        title: 'Generated',
        content: '<p>Generated</p>',
      }],
    }))
  })

  it('passes the advertisement to the AI generation and does not send versions on update', async () => {
    const wrapper = await mountForm(advertisementShow({ title: 'Tester', content: '<p>Join us</p>' }))

    expect(wrapper.findComponent({ name: 'AdvertisementGenerateModal' }).props('advertisementId')).toBe(advertisementShow().id)

    await submitForm(wrapper)

    expect(updateAdvertisement.mock.calls[0]![2]).not.toHaveProperty('versions')
  })

  it('selects the newly generated version in the AI generation', async () => {
    const wrapper = await mountForm()

    await openGeneration(wrapper)

    const generateModal = wrapper.findComponent({ name: 'AdvertisementGenerateModal' })
    await generateModal.findComponent({ name: 'CommonForm' }).trigger('submit')
    await flushPromises()

    expect(generateModal.findComponent({ name: 'AdvertisementGeneratePreview' }).props('index')).toBe(0)
    expect(wrapper.findComponent({ name: 'AdvertisementGeneratePreview' }).props('versions')).toHaveLength(1)
  })
})
