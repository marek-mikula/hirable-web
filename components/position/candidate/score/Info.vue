<template>
  <div
    v-if="positionCandidate.score"
    class="space-y-4"
  >
    <p class="text-sm text-muted">
      {{ positionCandidate.score.summary }}
    </p>

    <dl class="grid grid-cols-2 gap-3 text-sm">
      <div>
        <dt class="font-medium text-content">
          {{ $t('model.positionCandidate.hurdleResult') }}
        </dt>
        <dd :class="['mt-1', hurdleResultClass]">
          {{ $t(`model.positionCandidate.hurdleResults.${positionCandidate.hurdleResult}`) }}
        </dd>
      </div>
      <div>
        <dt class="font-medium text-content">
          {{ $t('model.positionCandidate.scoreCoverage') }}
        </dt>
        <dd class="mt-1 text-muted">
          {{ positionCandidate.scoreCoverage }} %
        </dd>
      </div>
    </dl>

    <div class="space-y-2">
      <div
        v-for="category in positionCandidate.score.categories"
        :key="category.category"
        class="space-y-1"
      >
        <FormLabel :label="$t(`model.positionRequirement.categories.${category.category}`)" />
        <CommonScale
          :max="100"
          :value="category.score"
        />
      </div>
    </div>

    <template v-if="!compact">
      <div
        v-if="verdictsToVerify.length > 0"
        class="space-y-1 rounded-control border border-warning/30 bg-warning/10 p-3"
      >
        <p class="text-sm font-medium text-warning">
          {{ $t('component.candidate.score.verify') }}
        </p>
        <ul class="list-disc pl-5 text-sm text-content">
          <li
            v-for="verdict in verdictsToVerify"
            :key="verdict.requirement.id"
          >
            {{ verdict.requirement.text }}
          </li>
        </ul>
      </div>

      <ul class="divide-y divide-line border-t border-line">
        <li
          v-for="verdict in positionCandidate.score.verdicts"
          :key="verdict.requirement.id"
          class="space-y-1 py-3 text-sm last:pb-0"
        >
          <div class="flex items-start gap-2">
            <component
              :is="verdictStyles[verdict.verdict].icon"
              :class="['size-4.5 shrink-0', verdictStyles[verdict.verdict].class]"
            />
            <span class="flex-1 min-w-0 font-medium text-content">
              {{ verdict.requirement.text }}
            </span>
            <CommonBadge
              v-if="verdict.requirement.mandatory"
              :label="$t('model.positionRequirement.mandatory')"
              variant="info"
            />
            <CommonBadge
              :label="$t(`model.positionCandidate.verdicts.${verdict.verdict}`)"
              :variant="verdictStyles[verdict.verdict].variant"
            />
          </div>
          <p
            v-if="verdict.evidence"
            class="pl-7 italic text-muted"
          >
            „{{ verdict.evidence }}“
          </p>
          <p class="pl-7 text-muted">
            {{ verdict.comment }}
          </p>
        </li>
      </ul>
    </template>
  </div>
</template>

<script lang="ts" setup>
import { CheckCircleIcon, MinusCircleIcon, QuestionMarkCircleIcon, XCircleIcon } from '@heroicons/vue/24/outline'
import type { AnyComponent } from '~/types/common'
import type { BadgeVariant } from '~/types/components/common/badge.types'
import type { PositionCandidate, PositionCandidateVerdict } from '~/repositories/resources'
import { HURDLE_RESULT, REQUIREMENT_VERDICT } from '~/types/enums'
import { getVerdictsToVerify } from '~/functions/score'

const props = withDefaults(defineProps<{
  positionCandidate: PositionCandidate
  compact?: boolean
}>(), {
  compact: false,
})

const verdictStyles: Record<REQUIREMENT_VERDICT, { icon: AnyComponent, class: string, variant: BadgeVariant }> = {
  [REQUIREMENT_VERDICT.MET]: { icon: CheckCircleIcon, class: 'text-success', variant: 'success' },
  [REQUIREMENT_VERDICT.PARTIAL]: { icon: MinusCircleIcon, class: 'text-warning', variant: 'warning' },
  [REQUIREMENT_VERDICT.NOT_MET]: { icon: XCircleIcon, class: 'text-danger', variant: 'danger' },
  [REQUIREMENT_VERDICT.NO_EVIDENCE]: { icon: QuestionMarkCircleIcon, class: 'text-subtle', variant: 'secondary' },
}

const verdictsToVerify = computed<PositionCandidateVerdict[]>(() => props.positionCandidate.score ? getVerdictsToVerify(props.positionCandidate.score) : [])

const hurdleResultClass = computed<string>(() => {
  switch (props.positionCandidate.hurdleResult) {
    case HURDLE_RESULT.PASSED:
      return 'text-success'
    case HURDLE_RESULT.FAILED:
      return 'text-danger'
    default:
      return 'text-warning'
  }
})
</script>
