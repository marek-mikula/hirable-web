<template>
  <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
    <DashboardMetricTile
      v-for="metric in metrics"
      :key="metric.metric"
      :metric="metric"
    />

    <ClientOnly>
      <teleport to="#page-title">
        <LayoutPageTitle
          :title="$t('page.dashboard.title')"
          :icon="HomeIcon"
        />
      </teleport>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { HomeIcon } from '@heroicons/vue/24/outline'

definePageMeta({
  layout: 'app',
  middleware: 'auth',
})

const { t } = useI18n()
const api = useApi()

const { data: metrics } = await useRequiredAsyncData(
  'dashboard-metrics',
  () => api.dashboard.metricIndex().then(response => response._data!.data.metrics),
)

useHead({
  title: () => t('page.dashboard.title'),
})
</script>
