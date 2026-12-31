<template>
  <div
    v-if="evaluations.length > 0"
    class="space-y-2"
  >
    <PositionCandidateEvaluationItem
      v-for="evaluation in evaluations"
      :key="evaluation.id"
      :evaluation="evaluation"
      class="bg-surface"
    >
      <template #actions>
        <div class="shrink-0 flex flex-col items-end text-sm">
          <CommonLink
            class="touch-area"
            :to="getEvaluationPositionLink(evaluation)"
          >
            {{ evaluation.position.name }}
          </CommonLink>
          <small
            v-if="evaluation.state === EVALUATION_STATE.FILLED"
            class="text-xs text-subtle"
          >
            {{ $t('component.candidate.evaluations.filledAt', { date: $formatter.date(evaluation.updatedAt) }) }}
          </small>
          <small
            v-else-if="evaluation.fillUntil"
            class="text-xs text-subtle"
          >
            {{ $t('model.positionCandidateEvaluation.fillUntil') }}: {{ $formatter.date(evaluation.fillUntil) }}
          </small>
        </div>
      </template>
    </PositionCandidateEvaluationItem>
  </div>
  <p
    v-else
    class="rounded-section border border-dashed border-strong px-4 py-8 text-center text-sm text-muted"
  >
    {{ $t('component.candidate.evaluations.empty') }}
  </p>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { PositionCandidateEvaluationList } from '~/repositories/resources'
import { EVALUATION_STATE } from '~/types/enums'
import { getCandidatePositionLink } from '~/functions/position'

defineProps<{
  evaluations: PositionCandidateEvaluationList[]
}>()

function getEvaluationPositionLink(evaluation: PositionCandidateEvaluationList): RouteLocationRaw {
  return getCandidatePositionLink({
    id: evaluation.positionCandidateId,
    positionId: evaluation.positionId,
    position: evaluation.position,
  })
}
</script>
