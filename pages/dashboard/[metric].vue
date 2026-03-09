<template>
  <div>
    <DashboardPositionGrid
      v-if="dashboardMetric.subject === DASHBOARD_SUBJECT.POSITION"
      :metric="dashboardMetric.metric"
    />
    <DashboardPositionCandidateGrid
      v-else
      :metric="dashboardMetric.metric"
    />

    <ClientOnly>
      <teleport to="#page-title">
        <LayoutPageTitle
          :title="$t(`page.dashboard.metrics.${dashboardMetric.metric}.title`)"
          :subtitle="$t(`page.dashboard.metrics.${dashboardMetric.metric}.description`, { days: positionCandidateConfig.maxIdleDays })"
          :icon="getDashboardMetricIcon(dashboardMetric.metric)"
        />
      </teleport>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { DASHBOARD_METRIC, DASHBOARD_SUBJECT } from '~/types/enums'
import { isEnumValue } from '~/functions/common'
import { getDashboardMetricIcon } from '~/functions/dashboard'
import { positionCandidateConfig } from '~/config/positionCandidate'

definePageMeta({
  layout: 'app',
  middleware: 'auth',
})

const { t } = useI18n()
const api = useApi()
const metric = useRouteParam<DASHBOARD_METRIC | null>('metric', value => isEnumValue(DASHBOARD_METRIC, value) ? value : null)

const { data: metrics } = await useRequiredAsyncData(
  'dashboard-metrics',
  () => api.dashboard.metricIndex().then(response => response._data!.data.metrics),
)

const dashboardMetric = metrics.value.find(item => item.metric === metric.value)

if (!dashboardMetric) {
  throw createError({ status: 404, fatal: true })
}

useHead({
  title: () => t(`page.dashboard.metrics.${dashboardMetric.metric}.title`),
})
</script>
