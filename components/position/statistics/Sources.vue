<template>
  <PositionStatisticsCard :title="$t('page.position.detail.statistics.sources.title')">
    <p
      v-if="sources.length === 0"
      class="text-sm text-muted"
    >
      {{ $t('page.position.detail.statistics.sources.empty') }}
    </p>
    <div
      v-else
      class="overflow-x-auto"
    >
      <table class="min-w-full text-sm">
        <thead>
          <tr class="text-left text-muted">
            <th class="pb-2 pr-3 font-medium">
              {{ $t('page.position.detail.statistics.sources.source') }}
            </th>
            <th class="pb-2 px-3 font-medium text-right">
              {{ $t('page.position.detail.statistics.sources.candidates') }}
            </th>
            <th class="pb-2 px-3 font-medium text-right">
              {{ $t('model.processStep.steps.interview') }}
            </th>
            <th class="pb-2 pl-3 font-medium text-right">
              {{ $t('model.processStep.steps.placement') }}
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-line">
          <tr
            v-for="source in sources"
            :key="`${source.type}:${source.channelName}`"
          >
            <td class="py-2 pr-3 text-content">
              {{ getSourceLabel(source) }}
              <span
                v-if="source.channelName && source.type"
                class="block text-xs text-muted"
              >
                {{ $t(`model.candidateSource.types.${source.type}`) }}
              </span>
            </td>
            <td class="py-2 px-3 text-right font-semibold text-content">
              {{ source.candidatesCount }}
            </td>
            <td class="py-2 px-3 text-right text-muted">
              {{ source.interviewCount }}
            </td>
            <td class="py-2 pl-3 text-right text-muted">
              {{ source.placementCount }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </PositionStatisticsCard>
</template>

<script setup lang="ts">
import type { PositionStatistics } from '~/repositories/resources'

defineProps<{
  sources: PositionStatistics['sources']
}>()

const { t } = useI18n()

function getSourceLabel(source: PositionStatistics['sources'][number]): string {
  if (source.channelName) {
    return source.channelName
  }

  return source.type ? t(`model.candidateSource.types.${source.type}`) : t('page.position.detail.statistics.sources.unknown')
}
</script>
