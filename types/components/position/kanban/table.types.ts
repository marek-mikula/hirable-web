import type {
  PositionCandidate,
  PositionProcessStep,
} from '~/repositories/resources'

export type KanbanMoveEvent = {
  positionCandidateId: number
  fromStepId: number
  toStepId: number
}

export interface KanbanStep {
  step: PositionProcessStep
  count: number
  positionCandidates: PositionCandidate[]
}

export type KanbanEvent = {
  event: 'positionCandidateUpdated'
  id: number
} | {
  event: 'positionCandidateMoveRequested'
  positionCandidate: PositionCandidate
} | {
  event: 'positionProcessStepDeleted'
  positionProcessStepId: number
} | {
  event: 'positionProcessStepUpdated'
  positionProcessStep: PositionProcessStep
}
