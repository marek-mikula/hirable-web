<template>
  <FormSelect
    v-if="options.length > 0"
    v-model="actionId"
    name="actionId"
    :label="$t('model.interview.action')"
    :error="error"
    :options="options"
    :empty-label="$t('component.interview.actionSelect.empty')"
    :disabled="disabled"
    hide-search
    @change="value => emit('change', value === null ? null : Number(value))"
  />
</template>

<script setup lang="ts">
import type { Interview, PositionCandidate } from '~/repositories/resources'
import type { SelectOption } from '~/types/common'
import type { SelectValue } from '~/types/components/form/select.types'
import { getLinkableInterviewActions } from '~/functions/interview'

const props = withDefaults(defineProps<{
  positionCandidate: PositionCandidate
  interviews: Interview[]
  interviewId?: number | null
  error?: string | null
  disabled?: boolean
}>(), {
  interviewId: null,
  error: null,
  disabled: false,
})

const emit = defineEmits<{
  (e: 'change', actionId: number | null): void
}>()

const { t } = useI18n()
const formatter = useFormatter()

const actionId = defineModel<SelectValue>({ default: null })

const options = computed<SelectOption[]>(() => getLinkableInterviewActions(props.positionCandidate.actions, props.interviews, props.interviewId)
  .map(action => ({
    value: action.id,
    label: [
      action.interviewType?.label ?? t('model.positionCandidateAction.types.interview'),
      action.date ? formatter.date(action.date) : null,
    ].filter(Boolean).join(' – '),
  })))
</script>
