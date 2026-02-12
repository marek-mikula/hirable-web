import { describe, expect, it } from 'vitest'
import { isProcessStep } from '~/functions/processStep'
import type { PositionProcessStep } from '~/repositories/resources'
import { PROCESS_STEP } from '~/types/enums'

function positionProcessStep(step: string): PositionProcessStep {
  return { id: 1, positionId: 3, step, label: null, order: 1, isCustom: false, isFixed: true, isRepeatable: false, triggersAction: null }
}

describe('isProcessStep', () => {
  it('compares the step of a position process step', () => {
    expect(isProcessStep(positionProcessStep(PROCESS_STEP.REJECTED), PROCESS_STEP.REJECTED)).toBe(true)
    expect(isProcessStep(positionProcessStep(PROCESS_STEP.NEW), PROCESS_STEP.REJECTED)).toBe(false)
    expect(isProcessStep(positionProcessStep('customStep'), PROCESS_STEP.REJECTED)).toBe(false)
  })
})
