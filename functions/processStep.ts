import type { SelectOptionLoader } from '~/types/common'
import type { PositionProcessStep, ProcessStep } from '~/repositories/resources'
import { PROCESS_STEP } from '~/types/enums'
import { isEnumValue } from '~/functions/common'

export function getProcessStepLabel(processStep: ProcessStep | PositionProcessStep): string {
  if ('label' in processStep && processStep.label) {
    return processStep.label
  }

  return processStep.isCustom ? processStep.step : getI18n().t(`model.processStep.steps.${processStep.step}`)
}

export function createProcessStepOptionLoader(includeCommon?: boolean): SelectOptionLoader {
  return () => useApi().processStep.index(includeCommon).then(response => response._data!.data.processSteps.map(processStep => ({
    label: getProcessStepLabel(processStep),
    value: processStep.id,
  })))
}

export function isProcessStep(positionProcessStep: PositionProcessStep, step: PROCESS_STEP): boolean {
  return isEnumValue(PROCESS_STEP, positionProcessStep.step) && positionProcessStep.step === step
}
