<template>
  <div class="w-full space-y-1 rounded-control border border-strong bg-raised px-2.5 py-2 text-left">
    <div class="flex items-center gap-1.5">
      <FormCheckbox
        v-if="allowSelect"
        :name="`action-select-${action.id}`"
        @click.stop
        @change="onSelect"
      />
      <component
        :is="positionCandidateActionIcons[action.type]"
        class="size-4 shrink-0 text-muted"
      />
      <span class="min-w-0 flex-1 truncate text-control font-medium">
        {{ getActionName(action) }}
      </span>
    </div>
    <p
      v-if="details.length > 0"
      class="text-xs text-muted"
    >
      {{ details.join(' • ') }}
    </p>
    <p class="text-xs text-subtle">
      <span v-tooltip="$t('model.common.updatedAt') + ': ' + $formatter.datetime(action.updatedAt)">
        {{ $formatter.fromNow(action.updatedAt) }}
      </span>
    </p>
  </div>
</template>

<script lang="ts" setup>
import type { PositionCandidateAction } from '~/repositories/resources'
import { getActionName } from '~/functions/action'
import { positionCandidateActionIcons } from '~/config/icons'
import { ACTION_TYPE } from '~/types/enums'

const props = defineProps<{
  action: PositionCandidateAction
  allowSelect?: boolean
}>()

const emit = defineEmits<{
  (e: 'select', value: boolean): void
}>()

const { t } = useI18n()
const formatter = useFormatter()

const details = computed<string[]>(() => {
  let details: (string | null)[] = []

  if (props.action.type === ACTION_TYPE.INTERVIEW) {
    details = [
      `${formatter.date(props.action.date!)} ${formatter.time(props.action.timeStart!)} - ${formatter.time(props.action.timeEnd!)}`,
      props.action.place,
      props.action.interviewForm!.label,
      props.action.interviewType!.label,
    ]
  }
  else if (props.action.type === ACTION_TYPE.TASK) {
    details = [
      props.action.date && props.action.timeEnd ? `${formatter.date(props.action.date)} ${formatter.time(props.action.timeEnd)}` : null,
      props.action.date && !props.action.timeEnd ? formatter.date(props.action.date) : null,
      props.action.taskType!.label,
    ]
  }
  else if (props.action.type === ACTION_TYPE.ASSESSMENT_CENTER) {
    details = [
      `${formatter.date(props.action.date!)} ${formatter.time(props.action.timeStart!)} - ${formatter.time(props.action.timeEnd!)}`,
      props.action.place,
    ]
  }
  else if (props.action.type === ACTION_TYPE.OFFER) {
    details = [
      `${props.action.offerSalary} ${props.action.offerSalaryCurrency!.label} / ${props.action.offerSalaryFrequency!.label}`,
      props.action.offerWorkload!.label,
      props.action.offerEmploymentRelationship!.label,
      formatter.date(props.action.offerStartDate!),
      t(`model.positionCandidateAction.offerStates.${props.action.offerState!}`),
    ]
  }
  else if (props.action.type === ACTION_TYPE.REJECTION) {
    details = [
      props.action.rejectedByCandidate ? t('model.positionCandidateAction.rejectedByCandidate') : null,
      props.action.refusalReason?.label ?? null,
      props.action.rejectionReason?.label ?? null,
    ]
  }
  else if (props.action.type === ACTION_TYPE.START_OF_WORK) {
    details = [
      formatter.date(props.action.realStartDate!),
    ]
  }

  return details.filter((item): item is string => item !== null)
})

function onSelect(value: boolean): void {
  emit('select', value)
}
</script>
