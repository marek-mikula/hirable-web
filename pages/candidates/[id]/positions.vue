<template>
  <DataGridTable
    ref="dataGrid"
    :identifier="GRID.CANDIDATE_POSITION"
    :callee="getPositionCandidates"
    :clicker="getCandidatePositionLink"
  >
    <template #nameSlot="{ item }">
      {{ item.position.name }}
    </template>

    <template #departmentSlot="{ item }">
      {{ item.position.department ?? '-' }}
    </template>

    <template #stateSlot="{ item }">
      <PositionState :state="item.position.state" />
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

    <template #createdAtSlot="{ item }">
      {{ $formatter.datetime(item.createdAt) }}
    </template>
  </DataGridTable>
</template>

<script lang="ts" setup>
import type { CandidateShow } from '~/repositories/resources'
import type { DataGridTableExpose, GridQueryString } from '~/types/components/dataGrid/table.types'
import { GRID } from '~/types/enums'
import { getProcessStepLabel } from '~/functions/processStep'
import { getCandidatePositionLink } from '~/functions/position'

const props = defineProps<{
  candidate: CandidateShow
}>()

const { t } = useI18n()
const api = useApi()

useHead({
  title: () => t('page.candidate.detail.tabs.positions'),
})

const dataGrid = useTemplateRef<DataGridTableExpose>('dataGrid')

async function getPositionCandidates(query: GridQueryString) {
  return (await api.candidate.positionIndex(props.candidate.id, query))._data!.data.positionCandidates
}

watch(() => props.candidate.positionCandidatesCount, async () => {
  await dataGrid.value?.refresh()
})
</script>
