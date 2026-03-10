import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import type { ComponentPublicInstance } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import GenerateModal from '~/components/interview/GenerateModal.vue'
import type {
  Interview,
  InterviewBase,
  InterviewShow,
  InterviewStructure,
  InterviewVersion,
  PositionCandidate,
  PositionCandidateAction,
  PositionShow,
} from '~/repositories/resources'
import type { InterviewGenerateModalExpose } from '~/types/components/interview/generateModal.types'
import { ACTION_TYPE, INTERVIEW_SCORECARD_STATE, INTERVIEW_VERSION_SOURCE } from '~/types/enums'

const structure: InterviewStructure = { goal: 'Goal', competencies: [], sections: [] }

function makeVersion(id: number, source: INTERVIEW_VERSION_SOURCE = INTERVIEW_VERSION_SOURCE.GENERATED): InterviewVersion {
  return {
    id,
    source,
    interviewType: { value: 'hr', label: 'HR' },
    duration: 60,
    message: null,
    structure,
    coreHash: 'hash',
    baseInterview: null,
    user: null,
    createdAt: '2026-11-15T10:00:00+01:00',
  }
}

function makeInterview(overrides: Partial<InterviewShow> = {}): InterviewShow {
  return {
    id: 4,
    name: 'HR round',
    interviewType: { value: 'hr', label: 'HR' },
    duration: 60,
    actionId: null,
    isLocked: false,
    currentVersionId: 1,
    coreHash: 'hash',
    scorecardsCount: 0,
    submittedScorecardsCount: 0,
    myScorecardState: INTERVIEW_SCORECARD_STATE.NONE,
    user: null,
    createdAt: '2026-11-15T10:00:00+01:00',
    currentVersion: makeVersion(1),
    sameCoreCount: 0,
    result: null,
    scorecards: null,
    ...overrides,
  }
}

const { index, store, update, bases, versions, storeVersion } = vi.hoisted(() => ({
  index: vi.fn(() => Promise.resolve({ _data: { data: { interviews: [] as Interview[] } } })),
  store: vi.fn(() => Promise.resolve({ _data: { data: { interview: makeInterview() } } })),
  update: vi.fn((_positionId: number, _positionCandidateId: number, _id: number, data: { versionId: number | null }) => Promise.resolve({
    _data: { data: { interview: makeInterview({ currentVersionId: data.versionId }) } },
  })),
  bases: vi.fn(() => Promise.resolve({
    _data: { data: { interviews: [{ id: 8, name: 'Other', interviewType: { value: 'manager', label: 'Manager' }, coreHash: 'x', user: null, createdAt: '' }] as InterviewBase[] } },
  })),
  versions: vi.fn(() => Promise.resolve({ _data: { data: { interviewVersions: [makeVersion(1), makeVersion(2)] } } })),
  storeVersion: vi.fn(() => Promise.resolve({ _data: { data: { interviewVersion: makeVersion(3, INTERVIEW_VERSION_SOURCE.REVISED) } } })),
}))

mockNuxtImport('useApi', () => () => ({
  interview: { index, store, update, bases, versions, storeVersion },
  classifier: {
    list: () => Promise.resolve({ _data: { data: { classifiers: [{ value: 'hr', label: 'HR' }, { value: 'manager', label: 'Manager' }] } } }),
  },
}))

mockNuxtImport('useToaster', () => () => ({
  success: vi.fn(),
}))

const position = { id: 3, requirements: [] } as unknown as PositionShow
const action = { id: 11, type: ACTION_TYPE.INTERVIEW, date: '2026-11-20', interviewType: { value: 'manager', label: 'Manager' } } as PositionCandidateAction
const positionCandidate = { id: 5, candidate: { fullName: 'Jana Nováková' }, actions: [action] } as unknown as PositionCandidate

async function mountModal(): Promise<VueWrapper> {
  return mountSuspended(GenerateModal, { props: { position, positionCandidate } })
}

async function open(wrapper: VueWrapper, interview: Interview | null = null, interviewAction: PositionCandidateAction | null = null): Promise<void> {
  ;(wrapper.vm as unknown as InterviewGenerateModalExpose).open(interview, interviewAction)
  await flushPromises()
}

async function submit(wrapper: VueWrapper, message: string | null = null): Promise<void> {
  if (message !== null) {
    await wrapper.findComponent({ name: 'FormTextarea' }).find('textarea').setValue(message)
  }

  await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
  await flushPromises()
}

function previewVersions(wrapper: VueWrapper): InterviewVersion[] {
  return wrapper.findComponent({ name: 'InterviewGeneratePreview' }).props('versions') as InterviewVersion[]
}

function previewText(wrapper: VueWrapper): string {
  return wrapper.findComponent({ name: 'InterviewGeneratePreview' }).text()
}

describe('interview generate modal', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('creates the interview with the type of the action and the preselected core of the same type', async () => {
    const wrapper = await mountModal()
    await open(wrapper, null, action)
    await submit(wrapper, 'Focus on leadership')

    expect(store).toHaveBeenCalledWith(3, 5, {
      name: null,
      actionId: 11,
      interviewType: 'manager',
      duration: 60,
      baseInterviewId: 8,
      message: 'Focus on leadership',
    })
    expect(previewVersions(wrapper).map(version => version.id)).toEqual([1])
    expect(wrapper.emitted('saved')).toHaveLength(1)
  })

  it('offers the loaded interview types and cores', async () => {
    const wrapper = await mountModal()
    await open(wrapper, null, action)

    const selects = wrapper.findAllComponents({ name: 'FormSelect' })

    expect(selects.find(select => select.props('name') === 'interviewType')?.text()).toContain('Manager')
    expect(selects.find(select => select.props('name') === 'baseInterviewId')?.text()).toContain('Other')
  })

  it('offers no interview action that is linked to another interview', async () => {
    index.mockResolvedValueOnce({ _data: { data: { interviews: [makeInterview({ actionId: action.id })] } } })

    const wrapper = await mountModal()
    await open(wrapper)

    expect(index).toHaveBeenCalledWith(3, 5)
    expect(wrapper.findAllComponents({ name: 'FormSelect' }).some(select => select.props('name') === 'actionId')).toBe(false)
  })

  it('revises the selected version of an existing interview', async () => {
    const wrapper = await mountModal()
    await open(wrapper, makeInterview())

    expect(versions).toHaveBeenCalledWith(3, 5, 4)
    expect(wrapper.findComponent({ name: 'InterviewGeneratePreview' }).props('index')).toBe(0)

    await submit(wrapper, 'Add a conflict question')

    expect(storeVersion).toHaveBeenCalledWith(3, 5, 4, {
      interviewType: null,
      duration: null,
      baseInterviewId: null,
      message: 'Add a conflict question',
      versionId: 1,
    })
    expect(previewVersions(wrapper).map(version => version.id)).toEqual([1, 2, 3])
  })

  it('makes the accepted version current', async () => {
    const wrapper = await mountModal()
    await open(wrapper, makeInterview())

    ;(wrapper.findComponent({ name: 'InterviewGeneratePreview' }).vm as ComponentPublicInstance).$emit('accept', makeVersion(2))
    await flushPromises()

    expect(update).toHaveBeenCalledWith(3, 5, 4, { name: 'HR round', actionId: null, versionId: 2 })
    expect(wrapper.findComponent({ name: 'InterviewGeneratePreview' }).props('currentVersionId')).toBe(2)
  })

  it('warns that a revision changes the taken-over core', async () => {
    versions.mockResolvedValueOnce({ _data: { data: { interviewVersions: [{ ...makeVersion(1), baseInterview: { id: 8, name: 'Other' } }] } } })
    storeVersion.mockResolvedValueOnce({ _data: { data: { interviewVersion: { ...makeVersion(2, INTERVIEW_VERSION_SOURCE.REVISED), coreHash: 'changed' } } } })

    const wrapper = await mountModal()
    await open(wrapper, makeInterview())

    expect(previewText(wrapper)).not.toContain('This version changes the shared core')

    await submit(wrapper, 'Replace the core questions')

    expect(wrapper.findComponent({ name: 'InterviewGeneratePreview' }).props('index')).toBe(1)
    expect(previewText(wrapper)).toContain('This version changes the shared core')
  })

  it('offers no generation for a locked interview', async () => {
    const wrapper = await mountModal()
    await open(wrapper, makeInterview({ isLocked: true }))

    expect(wrapper.findComponent({ name: 'CommonForm' }).exists()).toBe(false)
    expect(wrapper.findComponent({ name: 'CommonAlert' }).exists()).toBe(true)
  })
})
