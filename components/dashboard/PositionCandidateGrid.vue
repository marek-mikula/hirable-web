<template>
  <DataGridTable
    :identifier="GRID.DASHBOARD_POSITION_CANDIDATE"
    :callee="getPositionCandidates"
    :clicker="getCandidatePositionLink"
  >
    <template #candidateSlot="{ item }">
      {{ item.candidate.fullName }}
    </template>

    <template #positionSlot="{ item }">
      {{ item.position.name }}
    </template>

    <template #stepSlot="{ item }">
      {{ getProcessStepLabel(item.step) }}
    </template>

    <template #scoreSlot="{ item }">
      <PositionCandidateScoreBadge
        v-if="item.isScoreCalculated"
        :position-candidate="item"
      />
      <PositionCandidateScoreFailedBadge v-else-if="item.scoreFailedAt" />
      <span v-else>-</span>
    </template>

    <template #updatedAtSlot="{ item }">
      <span v-tooltip="$formatter.datetime(item.updatedAt)">
        {{ $formatter.fromNow(item.updatedAt) }}
      </span>
    </template>

    <template #createdAtSlot="{ item }">
      {{ $formatter.datetime(item.createdAt) }}
    </template>
  </DataGridTable>
</template>

<script setup lang="ts">
import type { GridQueryString } from '~/types/components/dataGrid/table.types'
import type { DASHBOARD_METRIC } from '~/types/enums'
import { GRID } from '~/types/enums'
import { getProcessStepLabel } from '~/functions/processStep'
import { getCandidatePositionLink } from '~/functions/position'

const props = defineProps<{
  metric: DASHBOARD_METRIC
}>()

const api = useApi()

async function getPositionCandidates(query: GridQueryString) {
  return (await api.dashboard.metricPositionCandidateIndex(props.metric, query))._data!.data.positionCandidates
}
</script>
