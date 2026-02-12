import type { PositionCandidate } from '~/repositories/resources'

export interface PositionKanbanMoveModalExpose {
  open(positionCandidates: PositionCandidate[]): void
  close(): void
}
