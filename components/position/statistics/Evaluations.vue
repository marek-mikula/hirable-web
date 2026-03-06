<template>
  <PositionStatisticsCard :title="$t('page.position.detail.statistics.evaluations.title')">
    <dl class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      <PositionStatisticsTile
        :label="$t('page.position.detail.statistics.evaluations.filled')"
        :value="`${evaluations.filledCount}/${evaluations.requestedCount}`"
      />
      <PositionStatisticsTile
        :label="$t('page.position.detail.statistics.evaluations.waiting')"
        :value="evaluations.waitingCount"
      />
      <PositionStatisticsTile
        :label="$t('page.position.detail.statistics.evaluations.overdue')"
        :value="evaluations.overdueCount"
      />
      <PositionStatisticsTile
        :label="$t('page.position.detail.statistics.evaluations.averageStars')"
        :value="evaluations.averageStars === null ? '-' : evaluations.averageStars.toLocaleString(locale)"
      />
    </dl>
  </PositionStatisticsCard>
</template>

<script setup lang="ts">
import type { PositionStatistics } from '~/repositories/resources'

defineProps<{
  evaluations: PositionStatistics['evaluations']
}>()

const { locale } = useI18n()
</script>
