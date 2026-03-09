<template>
  <NuxtLink
    :to="`/dashboard/${metric.metric}`"
    class="group flex flex-col rounded-lg border border-gray-200 bg-white p-5 shadow-xs transition hover:border-gray-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
  >
    <div class="flex items-center gap-x-3">
      <span :class="['flex size-9 shrink-0 items-center justify-center rounded-lg', toneClasses.icon]">
        <component
          :is="getDashboardMetricIcon(metric.metric)"
          class="size-5"
        />
      </span>
      <span class="min-w-0 flex-1 text-sm leading-snug text-gray-500">
        {{ $t(`page.dashboard.metrics.${metric.metric}.title`) }}
      </span>
      <ChevronRightIcon class="size-4 shrink-0 text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-gray-500" />
    </div>
    <div :class="['mt-4 text-5xl font-semibold tracking-tight tabular-nums', toneClasses.count]">
      {{ metric.count }}
    </div>
    <p class="mt-2 text-xs text-gray-400">
      {{ $t(`page.dashboard.metrics.${metric.metric}.description`, { days: positionCandidateConfig.maxIdleDays }) }}
    </p>
  </NuxtLink>
</template>

<script setup lang="ts">
import { ChevronRightIcon } from '@heroicons/vue/24/outline'
import type { DashboardMetric } from '~/repositories/resources'
import { getDashboardMetricIcon, isDashboardMetricAlert } from '~/functions/dashboard'
import { positionCandidateConfig } from '~/config/positionCandidate'

const props = defineProps<{
  metric: DashboardMetric
}>()

const toneClasses = computed<{ icon: string, count: string }>(() => {
  if (props.metric.count === 0) {
    return { icon: 'bg-gray-100 text-gray-400', count: 'text-gray-400' }
  }

  if (isDashboardMetricAlert(props.metric.metric)) {
    return { icon: 'bg-red-50 text-red-600', count: 'text-red-600' }
  }

  return { icon: 'bg-primary-50 text-primary-600', count: 'text-gray-900' }
})
</script>
