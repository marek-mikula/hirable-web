import { describe, expect, it } from 'vitest'
import type { Interview, InterviewBase, InterviewScorecard, InterviewStructure, InterviewVersion, PositionCandidateAction } from '~/repositories/resources'
import { changesSharedCore, formatInterviewScore, getInterviewQuestions, getInterviewVersionLabel, getLinkableInterviewActions, hasUnsubmittedScorecard, toScorecardAnswers, upsertInterview } from '~/functions/interview'
import { ACTION_TYPE, INTERVIEW_QUESTION_TYPE, INTERVIEW_SCORECARD_STATE, INTERVIEW_SECTION_TYPE, INTERVIEW_VERSION_SOURCE, REQUIREMENT_IMPORTANCE } from '~/types/enums'

const structure: InterviewStructure = {
  goal: 'Goal',
  competencies: [{ key: 'c1', name: 'Teamwork', description: 'Description', requirementIds: [], importance: REQUIREMENT_IMPORTANCE.HIGH }],
  sections: [
    { type: INTERVIEW_SECTION_TYPE.OPENING, title: 'Opening', minutes: 3, guidance: 'Welcome', questions: [] },
    {
      type: INTERVIEW_SECTION_TYPE.CORE,
      title: 'Core',
      minutes: 30,
      guidance: 'Rate',
      questions: [{ key: 'q1', text: 'Core?', type: INTERVIEW_QUESTION_TYPE.BEHAVIORAL, competencyKey: 'c1', purpose: 'Purpose', probes: [], anchors: { low: 'Low', mid: 'Mid', high: 'High' } }],
    },
    {
      type: INTERVIEW_SECTION_TYPE.VERIFICATION,
      title: 'Verification',
      minutes: 5,
      guidance: 'Verify',
      questions: [{ key: 'q2', text: 'Verify?', type: INTERVIEW_QUESTION_TYPE.VERIFICATION, competencyKey: null, purpose: 'Purpose', probes: [], anchors: null }],
    },
  ],
}

function version(overrides: Partial<InterviewVersion>): InterviewVersion {
  return {
    id: 1,
    source: INTERVIEW_VERSION_SOURCE.GENERATED,
    interviewType: { value: 'hr', label: 'HR' },
    duration: 60,
    message: null,
    structure,
    coreHash: 'hash',
    baseInterview: null,
    user: null,
    createdAt: '2026-11-15T10:00:00+01:00',
    ...overrides,
  }
}

const translate = (key: string, named: Record<string, unknown>): string => `${key}:${String(named.minutes)}`

describe('interview functions', () => {
  it('labels generated versions by their parameters and revised versions by the message', () => {
    expect(getInterviewVersionLabel(version({ message: 'Focus' }), translate)).toBe('HR, model.interview.durationMinutes:60, Focus')
    expect(getInterviewVersionLabel(version({ source: INTERVIEW_VERSION_SOURCE.REVISED, message: 'Shorter' }), translate)).toBe('Shorter')
  })

  it('lists questions of all sections', () => {
    expect(getInterviewQuestions(structure).map(question => question.key)).toEqual(['q1', 'q2'])
  })

  it('prepares answers of every question from the scorecard', () => {
    const scorecard = { answers: [{ key: 'q2', score: null, note: 'Verified' }] } as unknown as InterviewScorecard

    expect(toScorecardAnswers(structure, scorecard)).toEqual([
      { key: 'q1', score: null, note: null },
      { key: 'q2', score: null, note: 'Verified' },
    ])
    expect(toScorecardAnswers(structure, null)).toHaveLength(2)
  })

  it('formats scores with one decimal place', () => {
    expect(formatInterviewScore(2.75)).toBe('2.8')
    expect(formatInterviewScore(null)).toBe('–')
  })

  it('offers interview actions not linked to another interview', () => {
    const actions = [
      { id: 1, type: ACTION_TYPE.INTERVIEW },
      { id: 2, type: ACTION_TYPE.INTERVIEW },
      { id: 3, type: ACTION_TYPE.INTERVIEW },
      { id: 4, type: ACTION_TYPE.TASK },
    ] as PositionCandidateAction[]
    const interviews = [
      { id: 10, actionId: 1 },
      { id: 11, actionId: 2 },
      { id: 12, actionId: null },
    ] as Interview[]

    expect(getLinkableInterviewActions(actions, interviews, null).map(action => action.id)).toEqual([3])
    expect(getLinkableInterviewActions(actions, interviews, 11).map(action => action.id)).toEqual([2, 3])
  })

  it('replaces a saved interview or appends a new one', () => {
    const interviews = [{ id: 1, name: 'First' }, { id: 2, name: 'Second' }] as Interview[]

    expect(upsertInterview(interviews, { id: 2, name: 'Renamed' } as Interview).map(interview => interview.name)).toEqual(['First', 'Renamed'])
    expect(upsertInterview(interviews, { id: 3, name: 'Third' } as Interview).map(interview => interview.name)).toEqual(['First', 'Second', 'Third'])
  })

  it('detects an unsubmitted scorecard of the user', () => {
    expect(hasUnsubmittedScorecard([{ myScorecardState: INTERVIEW_SCORECARD_STATE.SUBMITTED }, { myScorecardState: INTERVIEW_SCORECARD_STATE.DRAFT }] as Interview[])).toBe(true)
    expect(hasUnsubmittedScorecard([{ myScorecardState: INTERVIEW_SCORECARD_STATE.SUBMITTED }, { myScorecardState: INTERVIEW_SCORECARD_STATE.NONE }] as Interview[])).toBe(false)
  })

  it('detects a version that changes the shared core of the current version', () => {
    const takenOver = version({ id: 1, coreHash: 'shared', baseInterview: { id: 8, name: 'Other' } })
    const own = version({ id: 1, coreHash: 'shared' })
    const changed = version({ id: 2, coreHash: 'changed', source: INTERVIEW_VERSION_SOURCE.REVISED })
    const bases = [{ id: 8, coreHash: 'shared' }] as InterviewBase[]

    expect(changesSharedCore(changed, takenOver, [])).toBe(true)
    expect(changesSharedCore(changed, own, bases)).toBe(true)
    expect(changesSharedCore(changed, own, [])).toBe(false)
    expect(changesSharedCore(version({ id: 2, coreHash: 'shared' }), takenOver, bases)).toBe(false)
    expect(changesSharedCore(changed, null, bases)).toBe(false)
  })
})
