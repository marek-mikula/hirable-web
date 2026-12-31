<template>
  <div class="divide-y divide-line rounded-card border border-line bg-surface">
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
          class="text-xs text-subtle"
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
        <div class="mt-1">
          <PositionCandidateEvaluationStars :stars="evaluation.stars ?? 1" />
        </div>
      </div>

      <div>
        <FormLabel :label="$t('model.positionCandidateEvaluation.evaluation')" />
        <div class="mt-1.5 rounded-control border border-strong bg-raised p-2.5 text-sm">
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
