<template>
  <PositionStatisticsCard :title="$t('page.position.detail.statistics.sources.title')">
    <p
      v-if="sources.length === 0"
      class="text-sm text-gray-500"
    >
      {{ $t('page.position.detail.statistics.sources.empty') }}
    </p>
    <div
      v-else
      class="overflow-x-auto"
    >
      <table class="min-w-full text-sm">
        <thead>
          <tr class="text-left text-gray-500">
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
        <tbody class="divide-y divide-gray-200">
          <tr
            v-for="source in sources"
            :key="`${source.type}:${source.channelName}`"
          >
            <td class="py-2 pr-3 text-gray-900">
              {{ getSourceLabel(source) }}
              <span
                v-if="source.channelName && source.type"
                class="block text-xs text-gray-500"
              >
                {{ $t(`model.candidateSource.types.${source.type}`) }}
              </span>
            </td>
            <td class="py-2 px-3 text-right font-semibold text-gray-900">
              {{ source.candidatesCount }}
            </td>
            <td class="py-2 px-3 text-right text-gray-700">
              {{ source.interviewCount }}
            </td>
            <td class="py-2 pl-3 text-right text-gray-700">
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
