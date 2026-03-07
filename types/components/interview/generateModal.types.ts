import type { Interview, PositionCandidateAction } from '~/repositories/resources'

export interface InterviewGenerateModalExpose {
  open(interview?: Interview | null, action?: PositionCandidateAction | null): void
  close(): void
}
