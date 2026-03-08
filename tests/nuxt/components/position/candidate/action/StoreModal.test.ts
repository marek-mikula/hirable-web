import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import StoreModal from '~/components/position/candidate/action/StoreModal.vue'
import type { PositionCandidate, PositionCandidateAction, PositionShow } from '~/repositories/resources'
import type { ActionStoreModalExpose } from '~/types/components/position/candidate/action/storeModal.types'
import { ACTION_TYPE } from '~/types/enums'

const { canGenerateInterview, bases } = vi.hoisted(() => ({
  canGenerateInterview: { value: true },
  bases: vi.fn(() => Promise.resolve({ _data: { data: { interviews: [] } } })),
}))

function makeAction(type: ACTION_TYPE): PositionCandidateAction {
  return {
    id: 11,
    positionCandidateId: 5,
    type,
    date: '2026-11-20',
    interviewType: { value: 'hr', label: 'HR' },
  } as unknown as PositionCandidateAction
}

mockNuxtImport('useApi', () => () => ({
  positionCandidateAction: {
    store: (_positionId: number, _positionCandidateId: number, data: { type: ACTION_TYPE }) => Promise.resolve({
      _data: { data: { positionCandidateAction: makeAction(data.type) } },
    }),
  },
  classifier: {
    index: () => Promise.resolve({ _data: { data: { classifiers: {} } } }),
    list: () => Promise.resolve({ _data: { data: { classifiers: [{ value: 'hr', label: 'HR' }] } } }),
  },
  interview: {
    index: () => Promise.resolve({ _data: { data: { interviews: [] } } }),
    bases,
  },
}))

mockNuxtImport('usePolicy', () => () => ({
  interview: { store: () => canGenerateInterview.value },
}))

mockNuxtImport('useToaster', () => () => ({
  success: vi.fn(),
  error: vi.fn(),
}))

mockNuxtImport('useAuth', () => () => ({
  user: ref({ id: 1, companyName: 'Hirable' }),
}))

const position = { id: 3, name: 'Developer', requirements: [] } as unknown as PositionShow
const positionCandidate = {
  id: 5,
  positionId: 3,
  candidate: { id: 9, fullName: 'Jana Nováková', email: 'jana@example.com', phone: '+420 123' },
  actions: [],
} as unknown as PositionCandidate

async function storeAction(type: ACTION_TYPE): Promise<VueWrapper> {
  const wrapper = await mountSuspended(StoreModal, { props: { position } })

  ;(wrapper.vm as unknown as ActionStoreModalExpose).open(type, [positionCandidate])
  await flushPromises()

  await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
  await flushPromises()

  return wrapper
}

describe('position candidate action store modal', () => {
  afterEach(() => {
    canGenerateInterview.value = true
    vi.clearAllMocks()
  })

  it('continues with generating the structure of a created interview', async () => {
    const wrapper = await storeAction(ACTION_TYPE.INTERVIEW)
    const generateModal = wrapper.findComponent({ name: 'InterviewGenerateModal' })

    expect(wrapper.emitted('create')).toEqual([[[makeAction(ACTION_TYPE.INTERVIEW)]]])
    expect(bases).toHaveBeenCalledWith(3, 5)
    expect((generateModal.props('positionCandidate') as PositionCandidate).actions).toEqual([makeAction(ACTION_TYPE.INTERVIEW)])
    expect(generateModal.findAllComponents({ name: 'FormSelect' }).find(select => select.props('name') === 'actionId')?.props('modelValue')).toBe(11)
  })

  it('does not continue with the structure of other actions', async () => {
    const wrapper = await storeAction(ACTION_TYPE.TASK)

    expect(wrapper.findComponent({ name: 'InterviewGenerateModal' }).exists()).toBe(false)
    expect(bases).not.toHaveBeenCalled()
  })

  it('does not continue with the structure for users who cannot generate it', async () => {
    canGenerateInterview.value = false

    const wrapper = await storeAction(ACTION_TYPE.INTERVIEW)

    expect(wrapper.findComponent({ name: 'InterviewGenerateModal' }).exists()).toBe(false)
  })
})
