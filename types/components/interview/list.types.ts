import type { PositionCandidateAction } from '~/repositories/resources'

export interface InterviewListExpose {
  openDetail(interviewId: number): void
  generate(action: PositionCandidateAction): void
}
