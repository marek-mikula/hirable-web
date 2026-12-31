import { describe, expect, it } from 'vitest'
import { positionCandidateActionIcons, positionCandidatePriorityMarks } from '~/config/icons'
import { getEnumValues } from '~/functions/common'
import { ACTION_TYPE, POSITION_CANDIDATE_PRIORITY } from '~/types/enums'

describe('icon mappings', () => {
  it('gives every action type its own icon', () => {
    const icons = getEnumValues(ACTION_TYPE).map(action => positionCandidateActionIcons[action])

    expect(icons.every(Boolean)).toBe(true)
    expect(new Set(icons).size).toBe(icons.length)
  })

  it('marks a higher priority with more exclamation marks', () => {
    expect(positionCandidatePriorityMarks[POSITION_CANDIDATE_PRIORITY.NONE]).toBe('')
    expect(positionCandidatePriorityMarks[POSITION_CANDIDATE_PRIORITY.LOW]).toBe('!')
    expect(positionCandidatePriorityMarks[POSITION_CANDIDATE_PRIORITY.HIGH]).toBe('!!')
    expect(positionCandidatePriorityMarks[POSITION_CANDIDATE_PRIORITY.HIGHEST]).toBe('!!!')
  })
})
