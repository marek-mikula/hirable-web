import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { ComponentPublicInstance } from 'vue'
import StoreModal from '~/components/position/candidate/StoreModal.vue'
import type { Candidate, Position, PositionCandidate } from '~/repositories/resources'
import type { PositionCandidateStoreModalExpose } from '~/types/components/position/candidate/storeModal.types'

const positionCandidate = { id: 9, positionId: 7 } as PositionCandidate

const { storePositionCandidate } = vi.hoisted(() => ({
  storePositionCandidate: vi.fn(() => Promise.resolve({ _data: { data: { positionCandidate } } })),
}))

mockNuxtImport('useApi', () => () => ({
  positionCandidate: {
    store: storePositionCandidate,
  },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
}))

async function openModal(props: { position?: Position, candidate?: Candidate }): Promise<VueWrapper> {
  const wrapper = await mountSuspended(StoreModal, { props })

  ;(wrapper.vm as unknown as PositionCandidateStoreModalExpose).open()
  await flushPromises()

  return wrapper
}

async function selectSearchValue(wrapper: VueWrapper, value: number): Promise<void> {
  ;(wrapper.findComponent({ name: 'FormSearchSelect' }).vm as ComponentPublicInstance).$emit('update:modelValue', value)
  await flushPromises()
}

function isSubmitDisabled(wrapper: VueWrapper): boolean {
  const submitButton = wrapper.findAllComponents({ name: 'CommonButton' })
    .map(button => (button.vm as ComponentPublicInstance).$props as { type?: string, disabled?: boolean })
    .find(buttonProps => buttonProps.type === 'submit')

  return submitButton!.disabled === true
}

async function submitForm(wrapper: VueWrapper): Promise<void> {
  await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
  await flushPromises()
}

describe('position candidate store modal', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('assigns a selected candidate to the given position and emits create', async () => {
    const wrapper = await openModal({ position: { id: 7, name: 'Developer' } as Position })

    expect(isSubmitDisabled(wrapper)).toBe(true)

    await selectSearchValue(wrapper, 3)

    expect(isSubmitDisabled(wrapper)).toBe(false)

    await submitForm(wrapper)

    expect(storePositionCandidate).toHaveBeenCalledWith(7, { candidateId: 3 })
    expect(wrapper.emitted('create')).toEqual([[positionCandidate]])
  })

  it('assigns the given candidate to a selected position', async () => {
    const wrapper = await openModal({ candidate: { id: 3, fullName: 'John Doe' } as Candidate })

    await selectSearchValue(wrapper, 7)
    await submitForm(wrapper)

    expect(storePositionCandidate).toHaveBeenCalledWith(7, { candidateId: 3 })
  })
})
