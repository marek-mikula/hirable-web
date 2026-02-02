import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import type { ComponentPublicInstance } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import GenerateModal from '~/components/advertisement/GenerateModal.vue'
import type { GeneratedAdvertisement } from '~/repositories/resources'
import type { GenerateData } from '~/repositories/advertisement/inputs'
import type { AdvertisementGenerateModalExpose, AdvertisementVersion } from '~/types/components/advertisement/generateModal.types'
import { ADVERTISEMENT_LENGTH, ADVERTISEMENT_TONE } from '~/types/enums'

const { generateAdvertisement, confirm } = vi.hoisted(() => ({
  generateAdvertisement: vi.fn((_positionId: number, data: GenerateData) => Promise.resolve({
    _data: { data: { advertisement: { title: `Title ${data.message ?? 'new'}`, content: `<p>${data.message ?? 'new'}</p>` } } },
  })),
  confirm: vi.fn(() => Promise.resolve(true)),
}))

mockNuxtImport('useApi', () => () => ({
  advertisement: {
    generate: generateAdvertisement,
  },
}))

mockNuxtImport('useModalConfirm', () => () => ({
  showConfirmModalPromise: confirm,
}))

async function openModal(current: GeneratedAdvertisement | null = null): Promise<VueWrapper> {
  const wrapper = await mountSuspended(GenerateModal, {
    props: { positionId: 3 },
  })

  ;(wrapper.vm as unknown as AdvertisementGenerateModalExpose).open(current)
  await flushPromises()

  return wrapper
}

async function submitWithMessage(wrapper: VueWrapper, message: string | null): Promise<void> {
  if (message !== null) {
    await wrapper.findComponent({ name: 'FormTextarea' }).find('textarea').setValue(message)
  }

  await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
  await flushPromises()
}

function previewVersions(wrapper: VueWrapper): AdvertisementVersion[] {
  return wrapper.findComponent({ name: 'AdvertisementGeneratePreview' }).props('versions') as AdvertisementVersion[]
}

function selectedIndex(wrapper: VueWrapper): number {
  return wrapper.findComponent({ name: 'AdvertisementGeneratePreview' }).props('index') as number
}

async function requestClose(wrapper: VueWrapper): Promise<void> {
  const modal = wrapper.findComponent({ name: 'CommonModal' }).vm as ComponentPublicInstance
  modal.$emit('close')
  await flushPromises()
}

describe('advertisement generate modal', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('generates the first version with the chosen tone, length and note', async () => {
    const wrapper = await openModal()

    expect(wrapper.findAllComponents({ name: 'FormSelect' })).toHaveLength(2)

    await submitWithMessage(wrapper, 'Modern office')

    expect(generateAdvertisement).toHaveBeenCalledWith(3, {
      tone: ADVERTISEMENT_TONE.FORMAL,
      length: ADVERTISEMENT_LENGTH.STANDARD,
      message: 'Modern office',
      advertisement: null,
    })
    expect(previewVersions(wrapper)).toEqual([expect.objectContaining({ title: 'Title Modern office', source: 'generated' })])
    expect(wrapper.findAllComponents({ name: 'FormSelect' })).toHaveLength(0)
    expect(wrapper.findComponent({ name: 'AdvertisementGenerateHistory' }).exists()).toBe(true)
  })

  it('revises the selected version with a message and keeps its tone and length', async () => {
    const wrapper = await openModal()

    await submitWithMessage(wrapper, null)
    await submitWithMessage(wrapper, 'Shorter')

    expect(generateAdvertisement).toHaveBeenLastCalledWith(3, {
      tone: ADVERTISEMENT_TONE.FORMAL,
      length: ADVERTISEMENT_LENGTH.STANDARD,
      message: 'Shorter',
      advertisement: { title: 'Title new', content: '<p>new</p>' },
    })

    const history = wrapper.findComponent({ name: 'AdvertisementGenerateHistory' }).vm as ComponentPublicInstance
    history.$emit('update:index', 0)
    await flushPromises()
    await submitWithMessage(wrapper, 'Longer')

    expect(generateAdvertisement).toHaveBeenLastCalledWith(3, expect.objectContaining({
      message: 'Longer',
      advertisement: { title: 'Title new', content: '<p>new</p>' },
    }))
    expect(previewVersions(wrapper).map(version => version.title)).toEqual(['Title new', 'Title Shorter', 'Title Longer'])
    expect(selectedIndex(wrapper)).toBe(2)
  })

  it('starts with the current text and revises it without tone and length', async () => {
    const wrapper = await openModal({ title: 'Accountant', content: '<p>Current</p>' })

    expect(previewVersions(wrapper)).toEqual([expect.objectContaining({ title: 'Accountant', source: 'current' })])

    await submitWithMessage(wrapper, 'Friendlier')

    expect(generateAdvertisement).toHaveBeenCalledWith(3, {
      tone: null,
      length: null,
      message: 'Friendlier',
      advertisement: { title: 'Accountant', content: '<p>Current</p>' },
    })
  })

  it('emits the accepted version', async () => {
    const wrapper = await openModal()

    await submitWithMessage(wrapper, null)
    const preview = wrapper.findComponent({ name: 'AdvertisementGeneratePreview' }).vm as ComponentPublicInstance
    preview.$emit('accept', previewVersions(wrapper)[0])
    await flushPromises()

    expect(wrapper.emitted('accept')).toEqual([[{ title: 'Title new', content: '<p>new</p>' }]])
    expect(confirm).not.toHaveBeenCalled()
  })

  it('closes without confirmation when nothing was generated', async () => {
    const wrapper = await openModal({ title: 'Accountant', content: '<p>Current</p>' })

    await requestClose(wrapper)

    expect(confirm).not.toHaveBeenCalled()
    expect(wrapper.findComponent({ name: 'CommonModal' }).props('open')).toBe(false)
  })

  it('asks for confirmation before discarding generated versions', async () => {
    const wrapper = await openModal()

    await submitWithMessage(wrapper, null)

    confirm.mockResolvedValueOnce(false)
    await requestClose(wrapper)

    expect(confirm).toHaveBeenCalledTimes(1)
    expect(wrapper.findComponent({ name: 'CommonModal' }).props('open')).toBe(true)

    await requestClose(wrapper)

    expect(wrapper.findComponent({ name: 'CommonModal' }).props('open')).toBe(false)
  })
})
