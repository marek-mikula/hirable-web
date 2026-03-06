<template>
  <PositionStatisticsCard :title="$t('page.position.detail.statistics.funnel.title')">
    <ol class="space-y-3">
      <li
        v-for="stage in funnel"
        :key="stage.step"
      >
        <div class="flex items-baseline justify-between gap-x-2 text-sm">
          <span class="font-medium text-gray-900">
            {{ stage.step === PROCESS_STEP.NEW ? $t('page.position.detail.statistics.funnel.candidates') : $t(`model.processStep.steps.${stage.step}`) }}
          </span>
          <span class="text-gray-700">
            <span class="font-semibold">{{ stage.count }}</span>
            <span
              v-if="stage.conversionRate !== null"
              v-tooltip="$t('page.position.detail.statistics.funnel.conversionTooltip')"
              class="ml-2 text-xs text-gray-500"
            >
              {{ stage.conversionRate }} %
            </span>
          </span>
        </div>
        <div class="mt-1 h-2 rounded-full bg-gray-100">
          <div
            class="h-2 rounded-full bg-primary-500"
            :style="{ width: `${getWidth(stage.count)}%` }"
          />
        </div>
      </li>
    </ol>
  </PositionStatisticsCard>
</template>

<script setup lang="ts">
import type { PositionStatistics } from '~/repositories/resources'
import { PROCESS_STEP } from '~/types/enums'

const props = defineProps<{
  funnel: PositionStatistics['funnel']
}>()

const maxCount = computed<number>(() => Math.max(...props.funnel.map(stage => stage.count), 0))

function getWidth(count: number): number {
  return maxCount.value > 0 ? count / maxCount.value * 100 : 0
}
</script>
