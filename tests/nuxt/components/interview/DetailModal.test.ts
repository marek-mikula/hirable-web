import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import type { ComponentPublicInstance } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import DetailModal from '~/components/interview/DetailModal.vue'
import type { Interview, InterviewShow, PositionCandidate, PositionCandidateAction, PositionShow } from '~/repositories/resources'
import type { InterviewDetailModalExpose } from '~/types/components/interview/detailModal.types'
import { ACTION_TYPE, INTERVIEW_SCORECARD_STATE, INTERVIEW_VERSION_SOURCE } from '~/types/enums'

function makeInterview(overrides: Partial<InterviewShow> = {}): InterviewShow {
  return {
    id: 4,
    name: 'HR round',
    interviewType: { value: 'hr', label: 'HR' },
    duration: 60,
    actionId: 11,
    isLocked: true,
    currentVersionId: 1,
    coreHash: 'hash',
    scorecardsCount: 1,
    submittedScorecardsCount: 1,
    myScorecardState: INTERVIEW_SCORECARD_STATE.NONE,
    user: null,
    createdAt: '2026-11-15T10:00:00+01:00',
    currentVersion: {
      id: 1,
      source: INTERVIEW_VERSION_SOURCE.GENERATED,
      interviewType: { value: 'hr', label: 'HR' },
      duration: 60,
      message: null,
      structure: { goal: 'Goal', competencies: [], sections: [] },
      coreHash: 'hash',
      baseInterview: null,
      user: null,
      createdAt: '2026-11-15T10:00:00+01:00',
    },
    sameCoreCount: 0,
    result: null,
    scorecards: null,
    ...overrides,
  }
}

const { show, update, success } = vi.hoisted(() => ({
  show: vi.fn(() => Promise.resolve({ _data: { data: { interview: makeInterview() } } })),
  update: vi.fn((_positionId: number, _positionCandidateId: number, _id: number, data: { actionId: number | null }) => Promise.resolve({
    _data: { data: { interview: makeInterview({ actionId: data.actionId }) } },
  })),
  success: vi.fn(),
}))

mockNuxtImport('useApi', () => () => ({
  interview: { show, update },
}))

mockNuxtImport('usePolicy', () => () => ({
  interview: { update: () => true, delete: () => false, score: () => false },
}))

mockNuxtImport('useToaster', () => () => ({
  success,
  commonError: vi.fn(),
}))

const position = { id: 3, requirements: [] } as unknown as PositionShow
const actions = [
  { id: 11, type: ACTION_TYPE.INTERVIEW, date: '2026-11-20', interviewType: { value: 'hr', label: 'HR' } },
  { id: 12, type: ACTION_TYPE.INTERVIEW, date: '2026-11-27', interviewType: { value: 'manager', label: 'Manager' } },
] as PositionCandidateAction[]
const positionCandidate = { id: 5, actions } as unknown as PositionCandidate
const interviews = [makeInterview()] as Interview[]

async function openModal(): Promise<VueWrapper> {
  const wrapper = await mountSuspended(DetailModal, { props: { position, positionCandidate, interviews } })

  ;(wrapper.vm as unknown as InterviewDetailModalExpose).open(4)
  await flushPromises()

  return wrapper
}

async function changeAction(wrapper: VueWrapper, actionId: number | null): Promise<void> {
  ;(wrapper.findComponent({ name: 'InterviewActionSelect' }).vm as ComponentPublicInstance).$emit('change', actionId)
  await flushPromises()
}

describe('interview detail modal', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('links another interview action to a locked interview and unlinks it', async () => {
    const wrapper = await openModal()

    expect(wrapper.findComponent({ name: 'InterviewActionSelect' }).props('modelValue')).toBe(11)

    await changeAction(wrapper, 12)

    expect(update).toHaveBeenLastCalledWith(3, 5, 4, { name: 'HR round', actionId: 12, versionId: 1 })
    expect(success).toHaveBeenLastCalledWith({ title: 'toast.interview.actionLinked' })
    expect(wrapper.emitted('update')?.at(-1)).toEqual([makeInterview({ actionId: 12 })])

    await changeAction(wrapper, null)

    expect(update).toHaveBeenLastCalledWith(3, 5, 4, { name: 'HR round', actionId: null, versionId: 1 })
    expect(success).toHaveBeenLastCalledWith({ title: 'toast.interview.actionUnlinked' })
    expect(wrapper.findComponent({ name: 'InterviewActionSelect' }).props('modelValue')).toBeNull()
  })

  it('restores the linked action when the change fails', async () => {
    update.mockRejectedValueOnce(new Error('Failed'))

    const wrapper = await openModal()

    ;(wrapper.findComponent({ name: 'InterviewActionSelect' }).vm as ComponentPublicInstance).$emit('update:modelValue', 12)
    await changeAction(wrapper, 12)

    expect(wrapper.findComponent({ name: 'InterviewActionSelect' }).props('modelValue')).toBe(11)
    expect(wrapper.emitted('update')).toHaveLength(1)
  })
})
