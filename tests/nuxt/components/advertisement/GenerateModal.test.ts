import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { SparklesIcon } from '@heroicons/vue/24/outline'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import type { ComponentPublicInstance } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import GenerateModal from '~/components/advertisement/GenerateModal.vue'
import type { AdvertisementVersion, GeneratedAdvertisement, User } from '~/repositories/resources'
import type { GenerateData, StoreVersionData } from '~/repositories/advertisement/inputs'
import type { AdvertisementGenerateModalExpose, GenerateModalVersion } from '~/types/components/advertisement/generateModal.types'
import { ADVERTISEMENT_LENGTH, ADVERTISEMENT_TONE, ADVERTISEMENT_VERSION_SOURCE } from '~/types/enums'

const author = { id: 7, fullName: 'Jana Nováková' } as User

function storedVersion(overrides: Partial<AdvertisementVersion> = {}): AdvertisementVersion {
  return {
    id: 1,
    source: ADVERTISEMENT_VERSION_SOURCE.GENERATED,
    tone: ADVERTISEMENT_TONE.FRIENDLY,
    length: ADVERTISEMENT_LENGTH.SHORT,
    message: null,
    title: 'Stored',
    content: '<p>Stored</p>',
    user: author,
    createdAt: '2026-11-13T10:00:00+01:00',
    ...overrides,
  }
}

const { generateAdvertisement, loadVersions, storeVersion } = vi.hoisted(() => ({
  generateAdvertisement: vi.fn((_positionId: number, data: GenerateData) => Promise.resolve({
    _data: { data: { advertisement: { title: `Title ${data.message ?? 'new'}`, content: `<p>${data.message ?? 'new'}</p>` } } },
  })),
  loadVersions: vi.fn((_positionId: number, _id: number) => Promise.resolve({ _data: { data: { advertisementVersions: [] as AdvertisementVersion[] } } })),
  storeVersion: vi.fn((_positionId: number, _id: number, data: StoreVersionData) => Promise.resolve({
    _data: { data: { advertisementVersion: storedVersion({ id: 99, source: data.versionId === null && data.advertisement === null ? ADVERTISEMENT_VERSION_SOURCE.GENERATED : ADVERTISEMENT_VERSION_SOURCE.REVISED, message: data.message, title: `Stored ${data.message ?? 'new'}` }) } },
  })),
}))

mockNuxtImport('useApi', () => () => ({
  advertisement: {
    generate: generateAdvertisement,
    versions: loadVersions,
    storeVersion,
  },
}))

async function mountModal(advertisementId: number | null = null): Promise<VueWrapper> {
  return mountSuspended(GenerateModal, {
    props: { positionId: 3, advertisementId },
  })
}

async function open(wrapper: VueWrapper, current: GeneratedAdvertisement | null = null): Promise<void> {
  ;(wrapper.vm as unknown as AdvertisementGenerateModalExpose).open(current)
  await flushPromises()
}

async function submitWithMessage(wrapper: VueWrapper, message: string | null): Promise<void> {
  if (message !== null) {
    await wrapper.findComponent({ name: 'FormTextarea' }).find('textarea').setValue(message)
  }

  await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
  await flushPromises()
}

async function selectVersion(wrapper: VueWrapper, index: number): Promise<void> {
  const history = wrapper.findComponent({ name: 'AdvertisementGenerateHistory' }).vm as ComponentPublicInstance
  history.$emit('update:index', index)
  await flushPromises()
}

async function startNewGeneration(wrapper: VueWrapper): Promise<void> {
  await wrapper.findAllComponents({ name: 'CommonButton' }).find(button => button.props('icon') === SparklesIcon && button.props('variant') === 'secondary')!.trigger('click')
  await flushPromises()
}

function previewVersions(wrapper: VueWrapper): GenerateModalVersion[] {
  return wrapper.findComponent({ name: 'AdvertisementGeneratePreview' }).props('versions') as GenerateModalVersion[]
}

function selectedIndex(wrapper: VueWrapper): number {
  return wrapper.findComponent({ name: 'AdvertisementGeneratePreview' }).props('index') as number
}

function isGenerateFormShown(wrapper: VueWrapper): boolean {
  return wrapper.findAllComponents({ name: 'FormSelect' }).length === 2
}

describe('advertisement generate modal of a new advertisement', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('generates the first version with the chosen tone, length and note', async () => {
    const wrapper = await mountModal()
    await open(wrapper)

    expect(isGenerateFormShown(wrapper)).toBe(true)

    await submitWithMessage(wrapper, 'Modern office')

    expect(generateAdvertisement).toHaveBeenCalledWith(3, {
      tone: ADVERTISEMENT_TONE.FORMAL,
      length: ADVERTISEMENT_LENGTH.STANDARD,
      message: 'Modern office',
      advertisement: null,
    })
    expect(previewVersions(wrapper)).toEqual([expect.objectContaining({ id: null, title: 'Title Modern office', source: ADVERTISEMENT_VERSION_SOURCE.GENERATED })])
    expect(wrapper.emitted('update:versions')).toHaveLength(1)
    expect(isGenerateFormShown(wrapper)).toBe(false)
  })

  it('revises the selected version with its text, tone and length', async () => {
    const wrapper = await mountModal()
    await open(wrapper)

    await submitWithMessage(wrapper, null)
    await submitWithMessage(wrapper, 'Shorter')
    await selectVersion(wrapper, 0)
    await submitWithMessage(wrapper, 'Longer')

    expect(generateAdvertisement).toHaveBeenLastCalledWith(3, {
      tone: ADVERTISEMENT_TONE.FORMAL,
      length: ADVERTISEMENT_LENGTH.STANDARD,
      message: 'Longer',
      advertisement: { title: 'Title new', content: '<p>new</p>' },
    })
    expect(previewVersions(wrapper).map(version => version.title)).toEqual(['Title new', 'Title Shorter', 'Title Longer'])
    expect(previewVersions(wrapper)[2]!.source).toBe(ADVERTISEMENT_VERSION_SOURCE.REVISED)
    expect(selectedIndex(wrapper)).toBe(2)
  })

  it('keeps the versions after closing and selects the newest one when opened again', async () => {
    const wrapper = await mountModal()
    await open(wrapper)
    await submitWithMessage(wrapper, null)
    await submitWithMessage(wrapper, 'Shorter')

    const modal = wrapper.findComponent({ name: 'CommonModal' }).vm as ComponentPublicInstance
    modal.$emit('close')
    await flushPromises()

    expect(wrapper.findComponent({ name: 'CommonModal' }).props('open')).toBe(false)

    await open(wrapper)

    expect(previewVersions(wrapper)).toHaveLength(2)
    expect(selectedIndex(wrapper)).toBe(1)
    expect(isGenerateFormShown(wrapper)).toBe(false)
  })

  it('starts a new generation and keeps the history', async () => {
    const wrapper = await mountModal()
    await open(wrapper)
    await submitWithMessage(wrapper, null)

    await startNewGeneration(wrapper)

    expect(isGenerateFormShown(wrapper)).toBe(true)

    await submitWithMessage(wrapper, 'Second')

    expect(generateAdvertisement).toHaveBeenLastCalledWith(3, expect.objectContaining({ message: 'Second', advertisement: null }))
    expect(previewVersions(wrapper).map(version => version.title)).toEqual(['Title new', 'Title Second'])
    expect(isGenerateFormShown(wrapper)).toBe(false)
  })

  it('starts with the current text and revises it without tone and length', async () => {
    const wrapper = await mountModal()
    await open(wrapper, { title: 'Accountant', content: '<p>Current</p>' })

    expect(previewVersions(wrapper)).toEqual([expect.objectContaining({ title: 'Accountant', source: 'current' })])

    await submitWithMessage(wrapper, 'Friendlier')

    expect(generateAdvertisement).toHaveBeenCalledWith(3, {
      tone: null,
      length: null,
      message: 'Friendlier',
      advertisement: { title: 'Accountant', content: '<p>Current</p>' },
    })
  })

  it('hides the current text which equals a version', async () => {
    const wrapper = await mountModal()
    await open(wrapper)
    await submitWithMessage(wrapper, null)

    await open(wrapper, { title: 'Title new', content: '<p>new</p>' })

    expect(previewVersions(wrapper)).toEqual([expect.objectContaining({ source: ADVERTISEMENT_VERSION_SOURCE.GENERATED })])
  })

  it('emits the accepted version and closes', async () => {
    const wrapper = await mountModal()
    await open(wrapper)
    await submitWithMessage(wrapper, null)

    const preview = wrapper.findComponent({ name: 'AdvertisementGeneratePreview' }).vm as ComponentPublicInstance
    preview.$emit('accept', previewVersions(wrapper)[0])
    await flushPromises()

    expect(wrapper.emitted('accept')).toEqual([[{ title: 'Title new', content: '<p>new</p>' }]])
    expect(wrapper.findComponent({ name: 'CommonModal' }).props('open')).toBe(false)
  })
})

describe('advertisement generate modal of an existing advertisement', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('loads the stored versions and selects the newest one', async () => {
    loadVersions.mockResolvedValueOnce({ _data: { data: { advertisementVersions: [storedVersion({ id: 1 }), storedVersion({ id: 2, title: 'Newest' })] } } })

    const wrapper = await mountModal(5)
    await open(wrapper)

    expect(loadVersions).toHaveBeenCalledWith(3, 5)
    expect(previewVersions(wrapper).map(version => version.id)).toEqual([1, 2])
    expect(previewVersions(wrapper)[0]!.user).toEqual(author)
    expect(selectedIndex(wrapper)).toBe(1)
    expect(isGenerateFormShown(wrapper)).toBe(false)
  })

  it('stores a new version', async () => {
    const wrapper = await mountModal(5)
    await open(wrapper)

    await submitWithMessage(wrapper, 'Modern office')

    expect(storeVersion).toHaveBeenCalledWith(3, 5, {
      tone: ADVERTISEMENT_TONE.FORMAL,
      length: ADVERTISEMENT_LENGTH.STANDARD,
      message: 'Modern office',
      versionId: null,
      advertisement: null,
    })
    expect(generateAdvertisement).not.toHaveBeenCalled()
    expect(previewVersions(wrapper)).toEqual([expect.objectContaining({ id: 99, title: 'Stored Modern office' })])
  })

  it('revises a stored version by its id', async () => {
    loadVersions.mockResolvedValueOnce({ _data: { data: { advertisementVersions: [storedVersion({ id: 1 })] } } })

    const wrapper = await mountModal(5)
    await open(wrapper)

    await submitWithMessage(wrapper, 'Shorter')

    expect(storeVersion).toHaveBeenCalledWith(3, 5, {
      tone: ADVERTISEMENT_TONE.FRIENDLY,
      length: ADVERTISEMENT_LENGTH.SHORT,
      message: 'Shorter',
      versionId: 1,
      advertisement: null,
    })
    expect(previewVersions(wrapper).map(version => version.id)).toEqual([1, 99])
  })

  it('revises the current text by sending it', async () => {
    loadVersions.mockResolvedValueOnce({ _data: { data: { advertisementVersions: [storedVersion({ id: 1 })] } } })

    const wrapper = await mountModal(5)
    await open(wrapper, { title: 'Current', content: '<p>Current</p>' })

    await selectVersion(wrapper, 0)
    await submitWithMessage(wrapper, 'Shorter')

    expect(storeVersion).toHaveBeenCalledWith(3, 5, {
      tone: null,
      length: null,
      message: 'Shorter',
      versionId: null,
      advertisement: { title: 'Current', content: '<p>Current</p>' },
    })
  })
})
