<template>
  <span
    v-if="hurdleTooltip && !hideTooltip"
    v-tooltip="hurdleTooltip"
    class="inline-flex"
  >
    <CommonBadge
      :label="label"
      :variant="variant"
      :icon="hurdleIcon"
    />
  </span>
  <CommonBadge
    v-else
    :label="label"
    :variant="variant"
    :icon="hurdleIcon"
  />
</template>

<script lang="ts" setup>
import { QuestionMarkCircleIcon, XCircleIcon } from '@heroicons/vue/24/outline'
import type { AnyComponent } from '~/types/common'
import type { BadgeVariant } from '~/types/components/common/badge.types'
import type { PositionCandidate } from '~/repositories/resources'
import { HURDLE_RESULT, SCORE_BAND } from '~/types/enums'
import { getScoreBand } from '~/functions/score'

const props = withDefaults(defineProps<{
  positionCandidate: Pick<PositionCandidate, 'totalScore' | 'hurdleResult'>
  hideTooltip?: boolean
}>(), {
  hideTooltip: false,
})

const { t } = useI18n()

const band = computed<SCORE_BAND>(() => getScoreBand(props.positionCandidate.totalScore!))

const label = computed<string>(() => `${t(`model.positionCandidate.scoreBands.${band.value}`)} · ${props.positionCandidate.totalScore}`)

const variant = computed<BadgeVariant>(() => {
  if (props.positionCandidate.hurdleResult === HURDLE_RESULT.FAILED) {
    return 'danger'
  }

  switch (band.value) {
    case SCORE_BAND.STRONG:
      return 'success'
    case SCORE_BAND.GOOD:
      return 'info'
    case SCORE_BAND.PARTIAL:
      return 'warning'
    default:
      return 'danger'
  }
})

const hurdleIcon = computed<AnyComponent | undefined>(() => {
  switch (props.positionCandidate.hurdleResult) {
    case HURDLE_RESULT.FAILED:
      return XCircleIcon
    case HURDLE_RESULT.UNVERIFIED:
      return QuestionMarkCircleIcon
    default:
      return undefined
  }
})

const hurdleTooltip = computed<string | null>(() => {
  return props.positionCandidate.hurdleResult && props.positionCandidate.hurdleResult !== HURDLE_RESULT.PASSED
    ? t(`model.positionCandidate.hurdleResults.${props.positionCandidate.hurdleResult}`)
    : null
})
</script>
