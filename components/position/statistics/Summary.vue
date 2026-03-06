<template>
  <dl class="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
    <PositionStatisticsTile
      large
      :label="$t('page.position.detail.statistics.summary.candidates')"
      :value="summary.candidatesCount"
      :hint="$t('page.position.detail.statistics.summary.candidatesHint', { active: summary.activeCandidatesCount, rejected: summary.rejectedCandidatesCount })"
    />
    <PositionStatisticsTile
      large
      :label="$t('page.position.detail.statistics.summary.jobSeats')"
      :value="`${summary.placedCandidatesCount}/${summary.jobSeatsNum}`"
    />
    <PositionStatisticsTile
      large
      :label="$t('page.position.detail.statistics.summary.offerAcceptance')"
      :value="summary.offerAcceptanceRate === null ? '-' : `${summary.offerAcceptanceRate} %`"
      :hint="$t('page.position.detail.statistics.summary.offerAcceptanceHint', { accepted: summary.acceptedOffersCount, rejected: summary.rejectedOffersCount, total: summary.offersCount })"
    />
    <PositionStatisticsTile
      large
      :label="$t('page.position.detail.statistics.summary.timeToHire')"
      :value="formatDays(summary.timeToHireDays)"
      :tooltip="$t('page.position.detail.statistics.summary.timeToHireTooltip', { step: $t('model.processStep.steps.placement') })"
    />
    <PositionStatisticsTile
      large
      :label="$t('page.position.detail.statistics.summary.timeToFill')"
      :value="formatDays(summary.timeToFillDays)"
      :tooltip="$t('page.position.detail.statistics.summary.timeToFillTooltip')"
    />
    <PositionStatisticsTile
      large
      :label="$t('page.position.detail.statistics.summary.openDays')"
      :value="formatDays(summary.openDays)"
      :tooltip="summary.openDays === null ? $t('page.position.detail.statistics.summary.openDaysUnknown') : null"
    />
  </dl>
</template>

<script setup lang="ts">
import type { PositionStatistics } from '~/repositories/resources'

defineProps<{
  summary: PositionStatistics['summary']
}>()

const { t, locale } = useI18n()

function formatDays(days: number | null): string {
  if (days === null) {
    return '-'
  }

  return t('page.position.detail.statistics.days', { days: days.toLocaleString(locale.value) })
}
</script>
