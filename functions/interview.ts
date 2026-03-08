import type {
  Interview,
  InterviewAnswer,
  InterviewQuestion,
  InterviewScorecard,
  InterviewStructure,
  InterviewVersion,
  PositionCandidateAction,
} from '~/repositories/resources'
import { ACTION_TYPE, INTERVIEW_VERSION_SOURCE } from '~/types/enums'

export function getInterviewVersionLabel(version: InterviewVersion, translate: (key: string, named: Record<string, unknown>) => string): string {
  if (version.source === INTERVIEW_VERSION_SOURCE.REVISED) {
    return version.message ?? ''
  }

  return [
    version.interviewType.label,
    translate('model.interview.durationMinutes', { minutes: version.duration }),
    version.message,
  ].filter(Boolean).join(', ')
}

export function getInterviewQuestions(structure: InterviewStructure): InterviewQuestion[] {
  return structure.sections.flatMap(section => section.questions)
}

export function toScorecardAnswers(structure: InterviewStructure, scorecard: InterviewScorecard | null): InterviewAnswer[] {
  return getInterviewQuestions(structure).map(question => ({
    key: question.key,
    score: scorecard?.answers.find(answer => answer.key === question.key)?.score ?? null,
    note: scorecard?.answers.find(answer => answer.key === question.key)?.note ?? null,
  }))
}

export function formatInterviewScore(score: number | null): string {
  return score === null ? '–' : score.toFixed(1)
}

export function getLinkableInterviewActions(actions: PositionCandidateAction[], interviews: Interview[], interviewId: number | null): PositionCandidateAction[] {
  const linkedActionIds = interviews
    .filter(interview => interview.id !== interviewId)
    .map(interview => interview.actionId)

  return actions.filter(action => action.type === ACTION_TYPE.INTERVIEW && !linkedActionIds.includes(action.id))
}

export function upsertInterview(interviews: Interview[], interview: Interview): Interview[] {
  return interviews.some(item => item.id === interview.id)
    ? interviews.map(item => item.id === interview.id ? interview : item)
    : [...interviews, interview]
}
