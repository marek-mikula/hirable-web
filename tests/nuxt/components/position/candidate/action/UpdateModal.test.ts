import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import type { ComponentPublicInstance } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import UpdateModal from '~/components/position/candidate/action/UpdateModal.vue'
import type { Interview, PositionCandidate, PositionCandidateAction, PositionShow } from '~/repositories/resources'
import type { PositionCandidateActionUpdateModalExpose } from '~/types/components/position/candidate/action/showModal.types'
import { ACTION_TYPE } from '~/types/enums'

const { canListInterviews, interviewIndex, interviewShow, interviewUpdate, bases } = vi.hoisted(() => ({
  canListInterviews: { value: true },
  interviewIndex: vi.fn(() => Promise.resolve({
    _data: {
      data: {
        interviews: [
          { id: 7, name: 'HR round', actionId: 1, interviewType: { value: 'hr', label: 'HR' }, user: null, currentVersionId: 1 },
          { id: 8, name: 'Technical round', actionId: null, interviewType: { value: 'technical', label: 'Technical' }, user: null, currentVersionId: 2 },
        ] as Interview[],
      },
    },
  })),
  interviewUpdate: vi.fn((_positionId: number, _positionCandidateId: number, id: number, data: { name: string, actionId: number | null }) => Promise.resolve({
    _data: { data: { interview: { id, name: data.name, actionId: data.actionId, interviewType: { value: 'technical', label: 'Technical' }, user: null, currentVersionId: 2 } } },
  })),
  interviewShow: vi.fn(() => new Promise(() => {})),
  bases: vi.fn(() => new Promise(() => {})),
}))

function makeAction(id: number): PositionCandidateAction {
  return {
    id,
    positionCandidateId: 5,
    type: ACTION_TYPE.INTERVIEW,
    date: '2026-11-20',
    timeStart: '10:00',
    timeEnd: '11:00',
    place: null,
    interviewForm: { value: 'online', label: 'Online' },
    interviewType: { value: 'hr', label: 'HR' },
    note: null,
  } as unknown as PositionCandidateAction
}

mockNuxtImport('useApi', () => () => ({
  positionCandidateAction: {
    show: (_positionId: number, _positionCandidateId: number, id: number) => Promise.resolve({ _data: { data: { positionCandidateAction: makeAction(id) } } }),
  },
  classifier: {
    index: () => Promise.resolve({ _data: { data: { classifiers: {} } } }),
    list: () => new Promise(() => {}),
  },
  interview: {
    index: interviewIndex,
    show: interviewShow,
    update: interviewUpdate,
    bases,
  },
}))

mockNuxtImport('usePolicy', () => () => ({
  positionCandidateAction: { update: () => false },
  interview: { index: () => canListInterviews.value, store: () => true, update: () => true },
}))

mockNuxtImport('useToaster', () => () => ({
  success: vi.fn(),
}))

const position = { id: 3 } as PositionShow
const positionCandidate = { id: 5, candidate: { fullName: 'Jana Nováková' }, actions: [] } as unknown as PositionCandidate

async function openModal(actionId: number): Promise<VueWrapper> {
  const wrapper = await mountSuspended(UpdateModal, { props: { position, positionCandidate } })

  ;(wrapper.vm as unknown as PositionCandidateActionUpdateModalExpose).open(actionId)
  await flushPromises()

  if (canListInterviews.value) {
    await vi.waitFor(() => {
      expect(wrapper.findComponent({ name: 'InterviewDetailModal' }).exists()).toBe(true)
    })
  }

  return wrapper
}

function findButton(label: string): HTMLButtonElement | undefined {
  return [...document.querySelectorAll('button')].find(button => button.textContent.trim() === label)
}

describe('position candidate action update modal', () => {
  afterEach(() => {
    canListInterviews.value = true
    document.body.innerHTML = ''
    vi.clearAllMocks()
  })

  it('opens the interview structure linked to the action', async () => {
    await openModal(1)

    expect(interviewIndex).toHaveBeenCalledWith(3, 5)
    expect(document.body.textContent).toContain('HR round')

    findButton('Open')!.click()
    await flushPromises()

    expect(interviewShow).toHaveBeenCalledWith(3, 5, 7)
  })

  it('nests the structure modals in the action modal so that clicks in them do not close it', async () => {
    const wrapper = await openModal(1)
    const [actionModal] = wrapper.findAllComponents({ name: 'CommonModal' })

    expect(actionModal!.findComponent({ name: 'InterviewDetailModal' }).exists()).toBe(true)
    expect(actionModal!.findComponent({ name: 'InterviewGenerateModal' }).exists()).toBe(true)
  })

  it('prepares an interview structure for the action without one', async () => {
    await openModal(2)

    expect(document.body.textContent).toContain('Not prepared yet')

    findButton('Prepare with AI')!.click()
    await flushPromises()

    expect(bases).toHaveBeenCalledWith(3, 5)
  })

  it('links an existing structure without an action to the action', async () => {
    const wrapper = await openModal(2)
    const select = wrapper.findAllComponents({ name: 'FormSelect' }).find(item => item.props('name') === 'interviewId')!

    expect(select.props('options')).toEqual([{ value: 8, label: 'Technical round · Technical' }])

    ;(select.vm as ComponentPublicInstance).$emit('update:modelValue', 8)
    await flushPromises()

    findButton('Link')!.click()
    await flushPromises()

    expect(interviewUpdate).toHaveBeenCalledWith(3, 5, 8, { name: 'Technical round', actionId: 2, versionId: 2 })
    expect(wrapper.emitted('update-interviews')).toHaveLength(1)
    expect(findButton('Open')).toBeDefined()
    expect(findButton('Link')).toBeUndefined()
  })

  it('offers no linking for an action with a structure', async () => {
    const wrapper = await openModal(1)

    expect(wrapper.findAllComponents({ name: 'FormSelect' }).some(item => item.props('name') === 'interviewId')).toBe(false)
  })

  it('hides interview structures from users who cannot see them', async () => {
    canListInterviews.value = false

    await openModal(1)

    expect(interviewIndex).not.toHaveBeenCalled()
    expect(document.body.textContent).not.toContain('Interview structure')
  })
})
