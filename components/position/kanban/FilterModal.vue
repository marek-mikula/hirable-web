<template>
  <CommonModal
    :open="opened"
    :title="$t('modal.position.kanban.filter.title')"
    :title-icon="FunnelIcon"
    width="md"
    @close="close"
  >
    <template #content>
      <form
        v-if="data"
        class="divide-y divide-gray-200"
        @submit.prevent="apply"
      >
        <div class="p-4 space-y-3">
          <FormBasicSelect
            v-model="data.filter.priority"
            name="priority"
            :label="$t('model.positionCandidate.priority')"
            :options="priorityOptions"
            :empty-option="$t('page.position.detail.candidates.kanban.filters.priority')"
            add-empty-option
          />
          <FormBasicSelect
            v-model="data.filter.scoreBand"
            name="scoreBand"
            :label="$t('model.positionCandidate.score')"
            :options="scoreBandOptions"
            :empty-option="$t('page.position.detail.candidates.kanban.filters.scoreBand')"
            add-empty-option
          />
          <FormBasicSelect
            v-model="data.filter.hurdleResult"
            name="hurdleResult"
            :label="$t('model.positionCandidate.hurdleResult')"
            :options="hurdleResultOptions"
            :empty-option="$t('page.position.detail.candidates.kanban.filters.hurdleResult')"
            add-empty-option
          />
          <FormBasicSelect
            v-model="data.sort"
            name="sort"
            :label="$t('page.position.detail.candidates.kanban.sort')"
            :options="sortOptions"
          />
          <FormCheckbox
            v-model="data.filter.idleOnly"
            name="idleOnly"
            :label="$t('page.position.detail.candidates.kanban.filters.idleOnly', { days: positionCandidateConfig.maxIdleDays })"
          />
          <FormCheckbox
            v-model="data.hideEmpty"
            name="hideEmpty"
            :label="$t('page.position.detail.candidates.kanban.hideEmpty')"
          />
        </div>

        <div class="p-4 flex items-center justify-between space-x-2">
          <CommonButton
            variant="secondary"
            :label="$t('page.position.detail.candidates.kanban.filters.reset')"
            @click="reset"
          />
          <div class="flex items-center space-x-2">
            <CommonButton
              variant="secondary"
              :label="$t('common.action.close')"
              @click="close"
            />
            <CommonButton
              type="submit"
              variant="primary"
              :label="$t('common.action.apply')"
            />
          </div>
        </div>
      </form>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import _ from 'lodash'
import { FunnelIcon } from '@heroicons/vue/24/outline'
import type { SelectOption } from '~/types/common'
import type { KanbanFilterModalData, PositionKanbanFilterModalExpose } from '~/types/components/position/kanban/filterModal.types'
import { HURDLE_RESULT, KANBAN_SORT, POSITION_CANDIDATE_PRIORITY, SCORE_BAND } from '~/types/enums'
import { getEnumValues } from '~/functions/common'
import { createEmptyKanbanFilter } from '~/functions/kanban'
import { positionCandidateConfig } from '~/config/positionCandidate'

const emit = defineEmits<{
  (e: 'apply', data: KanbanFilterModalData): void
}>()

const { t } = useI18n()

const opened = ref<boolean>(false)
const data = ref<KanbanFilterModalData | null>(null)

const priorityOptions = computed<SelectOption[]>(() => getEnumValues(POSITION_CANDIDATE_PRIORITY).map(priority => ({
  value: priority,
  label: t(`model.positionCandidate.priorities.${priority}`),
})))

const scoreBandOptions = computed<SelectOption[]>(() => getEnumValues(SCORE_BAND).map(scoreBand => ({
  value: scoreBand,
  label: t(`model.positionCandidate.scoreBands.${scoreBand}`),
})))

const hurdleResultOptions = computed<SelectOption[]>(() => getEnumValues(HURDLE_RESULT).map(hurdleResult => ({
  value: hurdleResult,
  label: t(`model.positionCandidate.hurdleResults.${hurdleResult}`),
})))

const sortOptions = computed<SelectOption[]>(() => getEnumValues(KANBAN_SORT).map(kanbanSort => ({
  value: kanbanSort,
  label: t(`page.position.detail.candidates.kanban.sorts.${kanbanSort}`),
})))

function reset(): void {
  data.value = {
    filter: { ...createEmptyKanbanFilter(), search: data.value?.filter.search ?? null },
    sort: KANBAN_SORT.DEFAULT,
    hideEmpty: false,
  }
}

function apply(): void {
  emit('apply', _.cloneDeep(data.value!))

  close()
}

function open(currentData: KanbanFilterModalData): void {
  data.value = _.cloneDeep(currentData)
  opened.value = true
}

function close(): void {
  opened.value = false
}

defineExpose<PositionKanbanFilterModalExpose>({
  open,
  close,
})
</script>
