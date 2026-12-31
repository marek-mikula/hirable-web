<template>
  <NuxtLink
    :to="`/dashboard/${metric.metric}`"
    class="group flex flex-col rounded-card border border-line bg-surface p-4 transition hover:border-field"
  >
    <div class="flex items-center gap-x-3">
      <span :class="['shrink-0', toneClasses.icon]">
        <component
          :is="getDashboardMetricIcon(metric.metric)"
          class="size-5"
        />
      </span>
      <span class="min-w-0 flex-1 text-sm leading-snug font-semibold text-content">
        {{ $t(`page.dashboard.metrics.${metric.metric}.title`) }}
      </span>
      <ChevronRightIcon class="size-4 shrink-0 text-subtle transition group-hover:translate-x-0.5 group-hover:text-muted" />
    </div>
    <div :class="['mt-3 text-title font-semibold tabular-nums', toneClasses.count]">
      {{ metric.count }}
    </div>
    <p class="mt-1 text-xs text-muted">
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
    return { icon: 'text-muted', count: 'text-subtle' }
  }

  if (isDashboardMetricAlert(props.metric.metric)) {
    return { icon: 'text-danger', count: 'text-danger' }
  }

  return { icon: 'text-muted', count: 'text-content' }
})
</script>
