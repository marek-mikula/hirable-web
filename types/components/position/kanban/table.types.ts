import type {
  PositionCandidate,
  PositionProcessStep,
} from '~/repositories/resources'
import type { HURDLE_RESULT, KANBAN_SORT, POSITION_CANDIDATE_PRIORITY, SCORE_BAND } from '~/types/enums'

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
  event: 'positionCandidateSelectionToggled'
  id: number
} | {
  event: 'positionProcessStepDeleted'
  positionProcessStepId: number
} | {
  event: 'positionProcessStepUpdated'
  positionProcessStep: PositionProcessStep
}

export type KanbanFilter = {
  search: string | null
  priority: POSITION_CANDIDATE_PRIORITY | null
  scoreBand: SCORE_BAND | null
  hurdleResult: HURDLE_RESULT | null
  idleOnly: boolean
}

export type KanbanSettings = {
  filter: KanbanFilter
  sort: KANBAN_SORT
  hideEmpty: boolean
  collapsedStepIds: number[] | null
}

export type KanbanMoveResult = {
  positionCandidate: PositionCandidate
  fromStep: KanbanStep
  toStep: KanbanStep
}
