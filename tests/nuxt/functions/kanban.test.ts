import { describe, expect, it } from 'vitest'
import { countActiveKanbanFilters, isPositionCandidateIdle, matchesKanbanFilter, sortPositionCandidates } from '~/functions/kanban'
import type { PositionCandidate } from '~/repositories/resources'
import type { KanbanFilter } from '~/types/components/position/kanban/table.types'
import { HURDLE_RESULT, KANBAN_SORT, POSITION_CANDIDATE_PRIORITY, PROCESS_STEP, SCORE_BAND } from '~/types/enums'

const emptyFilter: KanbanFilter = { search: null, priority: null, scoreBand: null, hurdleResult: null, idleOnly: false }

function positionCandidate(overrides: Partial<PositionCandidate> & { fullName?: string } = {}): PositionCandidate {
  const { fullName = 'John Doe', ...rest } = overrides

  return {
    id: 1,
    priority: POSITION_CANDIDATE_PRIORITY.NONE,
    totalScore: null,
    hurdleResult: null,
    idleDays: 0,
    createdAt: '2026-11-10T10:00:00+01:00',
    updatedAt: '2026-11-10T10:00:00+01:00',
    candidate: { fullName },
    step: { step: PROCESS_STEP.SCREENING },
    ...rest,
  } as unknown as PositionCandidate
}

describe('matchesKanbanFilter', () => {
  it('matches every candidate with an empty filter', () => {
    expect(matchesKanbanFilter(positionCandidate(), emptyFilter)).toBe(true)
  })

  it('filters candidates by name, priority, score band, hurdle result and idleness', () => {
    const candidate = positionCandidate({ fullName: 'Jane Roe', priority: POSITION_CANDIDATE_PRIORITY.HIGH, totalScore: 85, hurdleResult: HURDLE_RESULT.PASSED, idleDays: 5 })

    expect(matchesKanbanFilter(candidate, { ...emptyFilter, search: 'jane' })).toBe(true)
    expect(matchesKanbanFilter(candidate, { ...emptyFilter, search: 'john' })).toBe(false)
    expect(matchesKanbanFilter(candidate, { ...emptyFilter, priority: POSITION_CANDIDATE_PRIORITY.HIGH })).toBe(true)
    expect(matchesKanbanFilter(candidate, { ...emptyFilter, priority: POSITION_CANDIDATE_PRIORITY.LOW })).toBe(false)
    expect(matchesKanbanFilter(candidate, { ...emptyFilter, scoreBand: SCORE_BAND.STRONG })).toBe(true)
    expect(matchesKanbanFilter(candidate, { ...emptyFilter, scoreBand: SCORE_BAND.WEAK })).toBe(false)
    expect(matchesKanbanFilter(positionCandidate(), { ...emptyFilter, scoreBand: SCORE_BAND.WEAK })).toBe(false)
    expect(matchesKanbanFilter(candidate, { ...emptyFilter, hurdleResult: HURDLE_RESULT.FAILED })).toBe(false)
    expect(matchesKanbanFilter(candidate, { ...emptyFilter, idleOnly: true })).toBe(true)
    expect(matchesKanbanFilter(positionCandidate(), { ...emptyFilter, idleOnly: true })).toBe(false)
  })
})

describe('sortPositionCandidates', () => {
  const first = positionCandidate({ id: 1, fullName: 'Zoe', totalScore: 40, priority: POSITION_CANDIDATE_PRIORITY.HIGH, createdAt: '2026-11-01T10:00:00+01:00' })
  const second = positionCandidate({ id: 2, fullName: 'Adam', totalScore: 90, createdAt: '2026-11-05T10:00:00+01:00' })
  const third = positionCandidate({ id: 3, fullName: 'Mark', totalScore: null, createdAt: '2026-11-03T10:00:00+01:00' })

  it.each([
    [KANBAN_SORT.DEFAULT, [1, 2, 3]],
    [KANBAN_SORT.SCORE, [2, 1, 3]],
    [KANBAN_SORT.NAME, [2, 3, 1]],
    [KANBAN_SORT.CREATED_AT, [2, 3, 1]],
  ])('sorts candidates by %s', (sort, expected) => {
    const candidates = [third, second, first]

    expect(sortPositionCandidates(candidates, sort).map(item => item.id)).toEqual(expected)
    expect(candidates.map(item => item.id)).toEqual([3, 2, 1])
  })
})

describe('countActiveKanbanFilters', () => {
  it('counts active filters, a changed sort and hidden empty columns except the search', () => {
    expect(countActiveKanbanFilters({ filter: { ...emptyFilter, search: 'john' }, sort: KANBAN_SORT.DEFAULT, hideEmpty: false })).toBe(0)
    expect(countActiveKanbanFilters({
      filter: { ...emptyFilter, priority: POSITION_CANDIDATE_PRIORITY.HIGH, scoreBand: SCORE_BAND.GOOD, hurdleResult: HURDLE_RESULT.PASSED, idleOnly: true },
      sort: KANBAN_SORT.NAME,
      hideEmpty: true,
    })).toBe(6)
  })
})

describe('isPositionCandidateIdle', () => {
  it('marks a candidate nobody has worked on for the max idle days as idle', () => {
    expect(isPositionCandidateIdle(positionCandidate({ idleDays: 2 }))).toBe(true)
    expect(isPositionCandidateIdle(positionCandidate({ idleDays: 1 }))).toBe(false)
  })

  it('does not mark placed and rejected candidates as idle', () => {
    expect(isPositionCandidateIdle(positionCandidate({ idleDays: 5, step: { step: PROCESS_STEP.PLACEMENT } } as Partial<PositionCandidate>))).toBe(false)
    expect(isPositionCandidateIdle(positionCandidate({ idleDays: 5, step: { step: PROCESS_STEP.REJECTED } } as Partial<PositionCandidate>))).toBe(false)
  })
})
