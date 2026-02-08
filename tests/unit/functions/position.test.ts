import { describe, expect, it } from 'vitest'
import { getAfterOpenedStates, getCandidatePositionLink } from '~/functions/position'
import type { PositionCandidateList } from '~/repositories/resources'
import { POSITION_STATE } from '~/types/enums'

function makePositionCandidate(state: POSITION_STATE): PositionCandidateList {
  return { id: 3, positionId: 5, position: { id: 5, state } } as PositionCandidateList
}

describe('getCandidatePositionLink', () => {
  it('returns the kanban uri with the candidate detail of an opened position', () => {
    expect(getCandidatePositionLink(makePositionCandidate(POSITION_STATE.OPENED))).toEqual({
      path: '/positions/5/candidates',
      query: { positionCandidate: 3 },
    })
  })

  it.each([
    POSITION_STATE.CLOSED,
    POSITION_STATE.CANCELED,
  ])('returns the detail uri of a %s position', (state) => {
    expect(getCandidatePositionLink(makePositionCandidate(state))).toBe('/positions/5')
  })
})

describe('getAfterOpenedStates', () => {
  it('returns the states a position can be in after it has been opened', () => {
    expect(getAfterOpenedStates()).toEqual([
      POSITION_STATE.OPENED,
      POSITION_STATE.CLOSED,
      POSITION_STATE.CANCELED,
    ])
  })
})
