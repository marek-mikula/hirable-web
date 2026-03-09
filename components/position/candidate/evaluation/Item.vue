<template>
  <div class="rounded-md border border-gray-300 divide-y divide-gray-200">
    <div class="px-3 py-2 flex items-center space-x-2">
      <div class="flex-1 min-w-0">
        <div class="flex items-center space-x-2">
          <p class="text-sm font-medium">
            {{ evaluation.user.label }}
          </p>
          <PositionCandidateEvaluationState :state="evaluation.state" />
        </div>
        <small
          v-if="evaluation.user.id !== evaluation.creator.id"
          class="text-xs text-gray-400"
        >
          <span>{{ $t('model.positionCandidateEvaluation.creator') }}</span>:
          <span class="font-medium">{{ evaluation.creator.label }}</span>
        </small>
      </div>
      <slot name="actions" />
    </div>
    <div
      v-if="evaluation.state === EVALUATION_STATE.FILLED"
      class="p-3 space-y-2"
    >
      <div>
        <FormLabel :label="$t('model.positionCandidateEvaluation.stars')" />
        <div>
          {{ '⭐'.repeat(evaluation.stars ?? 1) }}
        </div>
      </div>

      <div>
        <FormLabel :label="$t('model.positionCandidateEvaluation.evaluation')" />
        <div class="bg-gray-50 rounded-md mt-2 p-2 border border-gray-200 text-sm">
          {{ evaluation.evaluation }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PositionCandidateEvaluationShow } from '~/repositories/resources'
import { EVALUATION_STATE } from '~/types/enums'

defineProps<{
  evaluation: PositionCandidateEvaluationShow
}>()
</script>
