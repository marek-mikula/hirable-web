import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import DetailInfo from '~/components/position/candidate/DetailInfo.vue'
import type { Interview, PositionCandidate, PositionCandidateAction, PositionShow } from '~/repositories/resources'
import { ACTION_TYPE, HURDLE_RESULT, REQUIREMENT_IMPORTANCE, REQUIREMENT_VERDICT, SCORE_CATEGORY } from '~/types/enums'

const { showInterview, bases } = vi.hoisted(() => ({
  showInterview: vi.fn(() => new Promise(() => {})),
  bases: vi.fn(() => new Promise(() => {})),
}))

mockNuxtImport('usePolicy', () => () => ({
  interview: { index: () => true, store: () => true },
}))

mockNuxtImport('useApi', () => () => ({
  interview: {
    index: () => Promise.resolve({ _data: { data: { interviews: [{ id: 7, name: 'HR round', actionId: 1, interviewType: { value: 'hr', label: 'HR' }, duration: 60, submittedScorecardsCount: 0 }] as Interview[] } } }),
    show: showInterview,
    bases,
    versions: () => new Promise(() => {}),
  },
  classifier: {
    list: () => new Promise(() => {}),
  },
}))

function interviewAction(id: number): PositionCandidateAction {
  return {
    id,
    type: ACTION_TYPE.INTERVIEW,
    date: '2026-11-20',
    timeStart: '10:00',
    timeEnd: '11:00',
    place: null,
    interviewForm: { value: 'online', label: 'Online' },
    interviewType: { value: 'hr', label: 'HR' },
    updatedAt: '2026-11-15T10:00:00+01:00',
  } as unknown as PositionCandidateAction
}

function positionCandidate(totalScore: number | null): PositionCandidate {
  return {
    id: 1,
    totalScore,
    scoreCoverage: totalScore === null ? null : 100,
    hurdleResult: totalScore === null ? null : HURDLE_RESULT.PASSED,
    isScoreCalculated: totalScore !== null,
    score: totalScore === null
      ? null
      : {
          summary: 'Strong PHP developer.',
          categories: [{ category: SCORE_CATEGORY.HARD_SKILLS, score: totalScore }],
          verdicts: [{
            requirement: { id: 1, text: 'PHP', category: SCORE_CATEGORY.HARD_SKILLS, mandatory: true, importance: REQUIREMENT_IMPORTANCE.HIGH },
            verdict: REQUIREMENT_VERDICT.MET,
            evidence: '5 years of PHP',
            comment: 'Strong PHP skills.',
          }],
        },
    actions: [],
    sources: [],
  } as unknown as PositionCandidate
}

function mountDetailInfo(totalScore: number | null) {
  return mountSuspended(DetailInfo, {
    props: {
      position: { id: 1 } as PositionShow,
      positionCandidate: positionCandidate(totalScore),
      hideActions: true,
    },
  })
}

describe('position candidate detail info', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('shows a pending message while the score is being calculated', async () => {
    const wrapper = await mountDetailInfo(null)

    expect(wrapper.text()).not.toContain('null')
    expect(wrapper.text()).toContain('The AI score is not available yet.')
  })

  it('shows the score when it is calculated', async () => {
    const wrapper = await mountDetailInfo(82)

    expect(wrapper.text()).toContain('Strong fit · 82')
    expect(wrapper.text()).toContain('Strong PHP developer.')
    expect(wrapper.text()).toContain('5 years of PHP')
    expect(wrapper.text()).not.toContain('The AI score is not available yet.')
  })

  it('opens the structure linked to an interview action or prepares a new one for it', async () => {
    const wrapper = await mountSuspended(DetailInfo, {
      props: {
        position: { id: 3 } as PositionShow,
        positionCandidate: { ...positionCandidate(null), id: 5, candidate: { fullName: 'Jana Nováková' }, actions: [interviewAction(1), interviewAction(2)] } as PositionCandidate,
      },
    })
    await flushPromises()

    const linkedButton = wrapper.findAll('button').find(button => button.text() === 'Structure: HR round')
    const generateButton = wrapper.findAll('button').find(button => button.text() === 'Prepare interview structure')

    expect(linkedButton).toBeDefined()
    expect(generateButton).toBeDefined()

    await linkedButton!.trigger('click')
    await flushPromises()

    expect(showInterview).toHaveBeenCalledWith(3, 5, 7)

    await generateButton!.trigger('click')
    await flushPromises()

    expect(bases).toHaveBeenCalledWith(3, 5)
  })
})
