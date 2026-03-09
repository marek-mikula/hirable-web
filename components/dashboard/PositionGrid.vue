<template>
  <DataGridTable
    :identifier="GRID.DASHBOARD_POSITION"
    :callee="getPositions"
    :clicker="getPositionApproveLink"
  >
    <template #nameSlot="{ item }">
      {{ item.name }}
    </template>

    <template #departmentSlot="{ item }">
      {{ item.department ?? '-' }}
    </template>

    <template #approveUntilSlot="{ item }">
      {{ item.approveUntil ? $formatter.date(item.approveUntil) : '-' }}
    </template>

    <template #createdAtSlot="{ item }">
      {{ $formatter.datetime(item.createdAt) }}
    </template>
  </DataGridTable>
</template>

<script setup lang="ts">
import type { PositionBrief } from '~/repositories/resources'
import type { GridQueryString } from '~/types/components/dataGrid/table.types'
import type { DASHBOARD_METRIC } from '~/types/enums'
import { GRID } from '~/types/enums'

const props = defineProps<{
  metric: DASHBOARD_METRIC
}>()

const api = useApi()

async function getPositions(query: GridQueryString) {
  return (await api.dashboard.metricPositionIndex(props.metric, query))._data!.data.positions
}

function getPositionApproveLink(item: PositionBrief): string {
  return `/positions/approve/${item.id}`
}
</script>
