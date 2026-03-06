<template>
  <div class="space-y-3 lg:space-y-4">
    <PositionStatisticsSummary :summary="statistics.summary" />
    <div class="grid gap-3 lg:grid-cols-2 lg:gap-4">
      <PositionStatisticsFunnel :funnel="statistics.funnel" />
      <PositionStatisticsSources :sources="statistics.sources" />
    </div>
    <PositionStatisticsEvaluations :evaluations="statistics.evaluations" />
  </div>
</template>

<script lang="ts" setup>
import type { PositionShow } from '~/repositories/resources'

const props = defineProps<{
  position: PositionShow
}>()

definePageMeta({
  keepalive: false,
})

const { t } = useI18n()
const api = useApi()
const policy = usePolicy()

if (!policy.position.statistics(props.position)) {
  throw createError({ status: 403, fatal: true })
}

const { data: statistics } = await useRequiredAsyncData(
  `position-statistics-${props.position.id}`,
  () => api.position.statistics(props.position.id).then(response => response._data!.data.statistics),
)

useHead({
  title: () => t('page.position.detail.tabs.statistics'),
})
</script>
