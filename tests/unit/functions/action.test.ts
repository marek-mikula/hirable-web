import { describe, expect, it } from 'vitest'
import { isActionAllowedInStep } from '~/functions/action'
import type { PositionProcessStep } from '~/repositories/resources'
import { ACTION_TYPE, PROCESS_STEP } from '~/types/enums'

function processStep(step: PROCESS_STEP | string): PositionProcessStep {
  return { step } as PositionProcessStep
}

describe('isActionAllowedInStep', () => {
  it('allows only the offer action in the offer step', () => {
    expect(isActionAllowedInStep(ACTION_TYPE.OFFER, processStep(PROCESS_STEP.OFFER))).toBe(true)
    expect(isActionAllowedInStep(ACTION_TYPE.INTERVIEW, processStep(PROCESS_STEP.OFFER))).toBe(false)
  })

  it('allows only the start of work action in the placement step', () => {
    expect(isActionAllowedInStep(ACTION_TYPE.START_OF_WORK, processStep(PROCESS_STEP.PLACEMENT))).toBe(true)
    expect(isActionAllowedInStep(ACTION_TYPE.OFFER, processStep(PROCESS_STEP.PLACEMENT))).toBe(false)
  })

  it('allows common actions in custom company steps', () => {
    expect(isActionAllowedInStep(ACTION_TYPE.INTERVIEW, processStep('customStep'))).toBe(true)
    expect(isActionAllowedInStep(ACTION_TYPE.OFFER, processStep('customStep'))).toBe(false)
  })
})
