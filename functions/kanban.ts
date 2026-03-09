import type { PositionCandidate } from '~/repositories/resources'
import type { KanbanFilter } from '~/types/components/position/kanban/table.types'
import type { KanbanFilterModalData } from '~/types/components/position/kanban/filterModal.types'
import { KANBAN_SORT, PROCESS_STEP } from '~/types/enums'
import { comparePositionCandidates, getScoreBand } from '~/functions/score'
import { positionCandidateConfig } from '~/config/positionCandidate'
import { searchInString } from '~/utils/helpers'

export function createEmptyKanbanFilter(): KanbanFilter {
  return {
    search: null,
    priority: null,
    scoreBand: null,
    hurdleResult: null,
    idleOnly: false,
  }
}

export function matchesKanbanFilter(positionCandidate: PositionCandidate, filter: KanbanFilter): boolean {
  if (filter.search && !searchInString(positionCandidate.candidate.fullName, filter.search)) {
    return false
  }

  if (filter.priority !== null && positionCandidate.priority !== filter.priority) {
    return false
  }

  if (filter.scoreBand !== null && (positionCandidate.totalScore === null || getScoreBand(positionCandidate.totalScore) !== filter.scoreBand)) {
    return false
  }

  if (filter.hurdleResult !== null && positionCandidate.hurdleResult !== filter.hurdleResult) {
    return false
  }

  return !filter.idleOnly || isPositionCandidateIdle(positionCandidate)
}

export function isPositionCandidateIdle(positionCandidate: PositionCandidate): boolean {
  const finalSteps: string[] = [PROCESS_STEP.PLACEMENT, PROCESS_STEP.REJECTED]

  return positionCandidate.idleDays >= positionCandidateConfig.maxIdleDays && !finalSteps.includes(positionCandidate.step.step)
}

export function countActiveKanbanFilters({ filter, sort, hideEmpty }: KanbanFilterModalData): number {
  return [
    filter.priority !== null,
    filter.scoreBand !== null,
    filter.hurdleResult !== null,
    filter.idleOnly,
    sort !== KANBAN_SORT.DEFAULT,
    hideEmpty,
  ].filter(Boolean).length
}

export function sortPositionCandidates(positionCandidates: PositionCandidate[], sort: KANBAN_SORT): PositionCandidate[] {
  const compareFn = {
    [KANBAN_SORT.DEFAULT]: comparePositionCandidates,
    [KANBAN_SORT.SCORE]: (a: PositionCandidate, b: PositionCandidate) => (b.totalScore ?? -1) - (a.totalScore ?? -1) || comparePositionCandidates(a, b),
    [KANBAN_SORT.NAME]: (a: PositionCandidate, b: PositionCandidate) => a.candidate.fullName.localeCompare(b.candidate.fullName),
    [KANBAN_SORT.CREATED_AT]: (a: PositionCandidate, b: PositionCandidate) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  }[sort]

  return [...positionCandidates].sort(compareFn)
}
