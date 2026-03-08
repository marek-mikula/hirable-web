import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import UpdateModal from '~/components/position/candidate/action/UpdateModal.vue'
import type { Interview, PositionCandidate, PositionCandidateAction, PositionShow } from '~/repositories/resources'
import type { PositionCandidateActionUpdateModalExpose } from '~/types/components/position/candidate/action/showModal.types'
import { ACTION_TYPE } from '~/types/enums'

const { canListInterviews, interviewIndex, interviewShow, bases } = vi.hoisted(() => ({
  canListInterviews: { value: true },
  interviewIndex: vi.fn(() => Promise.resolve({
    _data: { data: { interviews: [{ id: 7, name: 'HR round', actionId: 1 }] as Interview[] } },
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
    bases,
  },
}))

mockNuxtImport('usePolicy', () => () => ({
  positionCandidateAction: { update: () => false },
  interview: { index: () => canListInterviews.value, store: () => true },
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

  it('prepares an interview structure for the action without one', async () => {
    await openModal(2)

    expect(document.body.textContent).toContain('Not prepared yet')

    findButton('Prepare with AI')!.click()
    await flushPromises()

    expect(bases).toHaveBeenCalledWith(3, 5)
  })

  it('hides interview structures from users who cannot see them', async () => {
    canListInterviews.value = false

    await openModal(1)

    expect(interviewIndex).not.toHaveBeenCalled()
    expect(document.body.textContent).not.toContain('Interview structure')
  })
})
