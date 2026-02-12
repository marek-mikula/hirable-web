<template>
  <CommonModal
    :open="opened"
    :title="$t('modal.position.kanban.move.title')"
    width="md"
    @close="close"
    @hidden="clear"
  >
    <template #content>
      <form
        class="divide-y divide-gray-200"
        @submit.prevent="submit"
      >
        <div class="p-4 space-y-3">
          <FormBasicSelect
            v-model="stepId"
            name="positionProcessStep"
            :label="$t('modal.position.kanban.move.step')"
            :options="stepOptions"
            add-empty-option
            required
          />
        </div>

        <div class="p-4 flex items-center justify-between">
          <CommonButton
            variant="secondary"
            :label="$t('common.action.close')"
            @click="close"
          />
          <CommonButton
            type="submit"
            variant="primary"
            :label="$t('common.action.move')"
            :disabled="stepId === null"
          />
        </div>
      </form>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import type { PositionCandidate, PositionProcessStep } from '~/repositories/resources'
import type { SelectOption } from '~/types/common'
import type { PositionKanbanMoveModalExpose } from '~/types/components/position/kanban/moveModal.types'
import { getProcessStepLabel } from '~/functions/processStep'

const props = defineProps<{
  steps: PositionProcessStep[]
}>()

const emit = defineEmits<{
  (e: 'move', positionCandidates: PositionCandidate[], toStepId: number): void
}>()

const opened = ref<boolean>(false)
const positionCandidates = ref<PositionCandidate[]>([])
const stepId = ref<string | number | null>(null)

const stepOptions = computed<SelectOption[]>(() => {
  return props.steps
    .filter(step => positionCandidates.value.some(positionCandidate => positionCandidate.step.id !== step.id))
    .map(step => ({ value: step.id, label: getProcessStepLabel(step) }))
})

function submit(): void {
  if (stepId.value === null) {
    return
  }

  emit('move', positionCandidates.value, Number(stepId.value))

  close()
}

function open(positionCandidatesToMove: PositionCandidate[]): void {
  positionCandidates.value = positionCandidatesToMove
  opened.value = true
}

function close(): void {
  opened.value = false
}

function clear(): void {
  positionCandidates.value = []
  stepId.value = null
}

defineExpose<PositionKanbanMoveModalExpose>({
  open,
  close,
})
</script>
