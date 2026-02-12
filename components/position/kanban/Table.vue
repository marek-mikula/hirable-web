<template>
  <div class="space-y-3 lg:space-y-4">
    <!-- filter, search and settings bar -->
    <div class="flex items-center justify-between space-x-2">
      <div class="flex-1 min-w-0 flex items-center space-x-2">
        <CommonButton
          v-tooltip="$t('common.action.refresh')"
          variant="secondary"
          :icon="ArrowPathIcon"
          :loading="loading || dataLoading"
          @click="() => refresh()"
        />
        <FormInput
          v-model="filter.search"
          type="search"
          name="name"
          class="w-42"
          :icon="MagnifyingGlassIcon"
          :placeholder="$t('common.table.search')"
          :disabled="loading || dataLoading"
        />
        <FormCheckbox
          v-model="hideEmpty"
          name="hideEmpty"
          :label="$t('page.position.detail.candidates.kanban.hideEmpty')"
          :disabled="loading || dataLoading"
        />
      </div>

      <div class="flex items-center space-x-2">
        <template v-if="selecting">
          <span class="text-sm text-gray-500 whitespace-nowrap">
            {{ $t('page.position.detail.candidates.kanban.selected', { count: selectedPositionCandidateIds.length }) }}
          </span>
          <CommonButton
            variant="primary"
            :label="$t('model.positionCandidate.otherActions.move')"
            :disabled="selectedPositionCandidateIds.length === 0 || loading"
            @click="moveSelectedPositionCandidates"
          />
          <CommonButton
            variant="secondary"
            :label="$t('common.action.cancel')"
            @click="stopSelecting"
          />
        </template>
        <CommonButton
          v-else-if="showAddCandidatesButton"
          v-tooltip="$t('page.position.detail.candidates.kanban.select')"
          variant="secondary"
          :icon="CheckCircleIcon"
          :disabled="loading || dataLoading"
          @click="selecting = true"
        />
        <QuestionMarkCircleIcon
          v-tooltip="$t('tooltip.position.kanban.order')"
          class="size-5"
        />
        <CommonButton
          v-if="showAddCandidatesButton"
          v-tooltip="$t('modal.candidate.store.title')"
          variant="secondary"
          :icon="UserPlusIcon"
          @click="candidateStoreModalOpened = true"
        />
        <LazyPositionKanbanSettingsDropdown
          v-if="showSettingsDropdown"
          :disabled="loading || dataLoading"
          @create-process-step="onCreatePositionProcessStep"
          @set-process-step-order="onPositionProcessStepSetOrder"
        />
      </div>
    </div>

    <div class="flex flex-wrap items-center gap-2">
      <FormBasicSelect
        v-model="filter.priority"
        name="priority"
        class="w-44"
        :options="priorityOptions"
        :empty-option="$t('page.position.detail.candidates.kanban.filters.priority')"
        add-empty-option
      />
      <FormBasicSelect
        v-model="filter.scoreBand"
        name="scoreBand"
        class="w-44"
        :options="scoreBandOptions"
        :empty-option="$t('page.position.detail.candidates.kanban.filters.scoreBand')"
        add-empty-option
      />
      <FormBasicSelect
        v-model="filter.hurdleResult"
        name="hurdleResult"
        class="w-44"
        :options="hurdleResultOptions"
        :empty-option="$t('page.position.detail.candidates.kanban.filters.hurdleResult')"
        add-empty-option
      />
      <FormCheckbox
        v-model="filter.idleOnly"
        name="idleOnly"
        :label="$t('page.position.detail.candidates.kanban.filters.idleOnly', { days: positionCandidateConfig.maxIdleDays })"
      />
      <CommonButton
        v-if="isFilterActive"
        variant="secondary"
        :size="1"
        :label="$t('page.position.detail.candidates.kanban.filters.reset')"
        @click="resetFilter"
      />
      <div class="flex items-center gap-x-2 ml-auto">
        <FormLabel
          input-id="kanban-sort"
          :label="$t('page.position.detail.candidates.kanban.sort')"
        />
        <FormBasicSelect
          id="kanban-sort"
          v-model="sort"
          name="sort"
          class="w-48"
          :options="sortOptions"
        />
      </div>
    </div>

    <!-- columns -->
    <CommonAsyncData :async-data="asyncData">
      <template #initial>
        <div class="overflow-x-auto flex flex-nowrap gap-2 scrollbar-hidden">
          <div
            v-for="n in 5"
            :key="n"
            class="shrink-0 md:w-[350px] flex flex-col border border-gray-200 rounded-md overflow-hidden shadow-xs"
          >
            <div class="flex items-center p-2 bg-gray-50 border-b border-gray-200 space-x-2">
              <div class="h-[16px] animate-pulse bg-gray-100 rounded-md w-full" />
            </div>
            <div class="p-2 relative flex flex-col flex-1 min-h-0 space-y-2">
              <div
                v-for="placeholderIndex in 7"
                :key="placeholderIndex"
                class="border border-gray-200 bg-white rounded-md flex flex-col p-2 space-y-2"
              >
                <div class="flex items-center space-x-2">
                  <div class="h-[16px] animate-pulse bg-gray-100 rounded-md w-full" />
                </div>
                <div class="flex items-center justify-between">
                  <div class="h-[16px] animate-pulse bg-gray-100 rounded-md w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>

      <template #data>
        <div class="relative">
          <div
            v-if="canScrollLeft"
            class="absolute inset-y-0 left-0 z-10 w-12 flex items-start pt-1.5 pl-1 bg-linear-to-r from-white to-transparent pointer-events-none"
          >
            <CommonButton
              v-tooltip="$t('common.action.scrollLeft')"
              variant="secondary"
              :size="1"
              :icon="ChevronLeftIcon"
              class="pointer-events-auto shadow-sm"
              @click="scrollLeft"
            />
          </div>

          <div
            v-if="canScrollRight"
            class="absolute inset-y-0 right-0 z-10 w-12 flex items-start justify-end pt-1.5 pr-1 bg-linear-to-l from-white to-transparent pointer-events-none"
          >
            <CommonButton
              v-tooltip="$t('common.action.scrollRight')"
              variant="secondary"
              :size="1"
              :icon="ChevronRightIcon"
              class="pointer-events-auto shadow-sm"
              @click="scrollRight"
            />
          </div>

          <div
            ref="columnsContainer"
            class="overflow-x-auto flex flex-nowrap gap-2 scrollbar-hidden"
          >
            <PositionKanbanColumn
              v-for="kanbanStep in visibleSteps"
              :key="kanbanStep.step.id"
              :position="position"
              :kanban-step="kanbanStep"
              :disabled="loading || dataLoading"
              :scroll-container="columnsContainer"
              :collapsed="collapsedStepIds.includes(kanbanStep.step.id)"
              :selectable="selecting"
              :selected-ids="selectedPositionCandidateIds"
              @move="onMove"
              @toggle-collapse="toggleCollapsedStep(kanbanStep.step.id)"
              @create-action="onCreateAction"
              @event="onEvent"
            />
          </div>
        </div>
      </template>
    </CommonAsyncData>

    <LazyPositionProcessStepSetOrderModal
      v-if="policy.position.setProcessStepOrder(position)"
      ref="positionProcessStepSetOrderModal"
      :position="position"
      @update="onPositionProcessStepOrderSet"
    />

    <LazyPositionProcessStepStoreModal
      v-if="policy.positionProcessStep.store(position)"
      ref="positionProcessStepStoreModal"
      :position="position"
      @create="onPositionProcessStepCreated"
    />

    <LazyCandidateStoreModal
      v-if="showAddCandidatesButton"
      :open="candidateStoreModalOpened"
      :position="position"
      @close="candidateStoreModalOpened = false"
    />

    <PositionKanbanMoveModal
      ref="moveModal"
      :steps="kanbanSteps?.map(kanbanStep => kanbanStep.step) ?? []"
      @move="onMoveToStep"
    />

    <PositionCandidateActionStoreModal
      ref="actionStoreModal"
      :position="position"
      @create="() => refresh()"
    />
  </div>
</template>

<script lang="ts" setup>
import _ from 'lodash'
import { UserPlusIcon, ArrowPathIcon, MagnifyingGlassIcon, QuestionMarkCircleIcon, ChevronLeftIcon, ChevronRightIcon, CheckCircleIcon } from '@heroicons/vue/24/outline'
import type { PositionCandidate, PositionProcessStep, PositionShow } from '~/repositories/resources'
import type { KanbanEvent, KanbanMoveEvent, KanbanMoveResult, KanbanSettings, KanbanStep } from '~/types/components/position/kanban/table.types'
import type { SelectOption } from '~/types/common'
import type { ActionStoreModalExpose } from '~/types/components/position/candidate/action/storeModal.types'
import type { PositionKanbanMoveModalExpose } from '~/types/components/position/kanban/moveModal.types'
import type { PositionProcessStepStoreModalExpose } from '~/types/components/position/processStep/storeModal.types'
import type { PositionProcessStepSetOrderModalExpose } from '~/types/components/position/processStep/setOrderModal.types'
import { getProcessStepLabel, isProcessStep } from '~/functions/processStep'
import { getEnumValues } from '~/functions/common'
import { createEmptyKanbanFilter, isKanbanFilterActive, matchesKanbanFilter, sortPositionCandidates } from '~/functions/kanban'
import { positionCandidateConfig } from '~/config/positionCandidate'
import type { ACTION_TYPE } from '~/types/enums'
import { HURDLE_RESULT, KANBAN_SORT, POSITION_CANDIDATE_PRIORITY, PROCESS_STEP, RESPONSE_CODE, SCORE_BAND } from '~/types/enums'

const props = defineProps<{
  position: PositionShow
}>()

const api = useApi()
const toaster = useToaster()
const policy = usePolicy()
const { t } = useI18n()

const asyncData = useAsyncData<KanbanStep[]>(
  () => `position-kanban-${props.position.id}`,
  () => handleThrow(() => fetchKanbanSteps()),
)

const {
  data: kanbanSteps,
  pending: dataLoading,
  refresh,
} = asyncData

const positionProcessStepStoreModal = ref<PositionProcessStepStoreModalExpose>()
const positionProcessStepSetOrderModal = ref<PositionProcessStepSetOrderModalExpose>()
const actionStoreModal = ref<ActionStoreModalExpose>()
const moveModal = useTemplateRef<PositionKanbanMoveModalExpose>('moveModal')
const columnsContainer = useTemplateRef<HTMLElement>('columnsContainer')
const { canScrollLeft, canScrollRight, scrollLeft, scrollRight, update: updateHorizontalScroll } = useHorizontalScroll(columnsContainer, positionCandidateConfig.kanbanScrollStep)

const candidateStoreModalOpened = ref(false)
const selecting = ref<boolean>(false)
const selectedPositionCandidateIds = ref<number[]>([])

const settings = useLocalStorageState<KanbanSettings>(() => `kanban-settings-${props.position.id}`, {
  filter: createEmptyKanbanFilter(),
  sort: KANBAN_SORT.DEFAULT,
  hideEmpty: false,
  collapsedStepIds: null,
})
const filter = toRef(settings.value, 'filter')
const sort = toRef(settings.value, 'sort')
const hideEmpty = toRef(settings.value, 'hideEmpty')
const loading = ref<boolean>(false)

const visibleSteps = computed<KanbanStep[]>(() => {
  const steps = (kanbanSteps.value ?? []).map(step => ({
    ...step,
    positionCandidates: sortPositionCandidates(step.positionCandidates.filter(item => matchesKanbanFilter(item, filter.value)), sort.value),
  }))

  return hideEmpty.value ? steps.filter(step => step.positionCandidates.length > 0) : steps
})

const isFilterActive = computed<boolean>(() => isKanbanFilterActive(filter.value))

const collapsedStepIds = computed<number[]>(() => {
  return settings.value.collapsedStepIds ?? (kanbanSteps.value ?? [])
    .filter(kanbanStep => isProcessStep(kanbanStep.step, PROCESS_STEP.REJECTED))
    .map(kanbanStep => kanbanStep.step.id)
})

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

const showAddCandidatesButton = computed<boolean>(() => {
  return policy.position.update(props.position)
})

const showSettingsDropdown = computed<boolean>(() => {
  return policy.position.setProcessStepOrder(props.position)
    || policy.positionProcessStep.store(props.position)
})

async function fetchKanbanSteps(): Promise<KanbanStep[]> {
  // must be done like this, otherwise Nuxt
  // throws an error :(
  // @see https://github.com/nuxt/nuxt/issues/25099
  const nuxtApp = useNuxtApp()
  const positionProcessSteps = await nuxtApp.runWithContext(() => api.positionProcessStep.index(props.position.id).then(res => res._data!.data.positionProcessSteps))
  const positionCandidates = await nuxtApp.runWithContext(() => api.positionCandidate.index(props.position.id).then(res => res._data!.data.positionCandidates))

  const kanbanSteps: KanbanStep[] = []

  for (const positionProcessStep of positionProcessSteps) {
    const stepPositionCandidates = positionCandidates.filter(item => item.step.id === positionProcessStep.id)
    kanbanSteps.push({
      step: positionProcessStep,
      count: stepPositionCandidates.length,
      positionCandidates: stepPositionCandidates,
    })
  }

  return kanbanSteps
}

async function onSetStepError(e: unknown): Promise<boolean> {
  if (!isJsonResponseError(e, RESPONSE_CODE.JOB_SEATS_FILLED)) {
    return false
  }

  await toaster.error({
    title: 'toast.position.candidate.jobSeatsFilled',
  })

  return true
}

async function onMove(event: KanbanMoveEvent): Promise<void> {
  const result = await moveToStep(event)

  if (!result) {
    return
  }

  await toaster.success({
    title: {
      key: 'toast.position.kanban.setStep',
      values: {
        step: getProcessStepLabel(result.toStep.step),
      },
    },
  })

  if (needsStepAction(result)) {
    actionStoreModal.value!.open(result.toStep.step.triggersAction!, [result.positionCandidate])
  }
}

async function moveToStep({ positionCandidateId, fromStepId, toStepId }: KanbanMoveEvent): Promise<KanbanMoveResult | null> {
  const fromStep = kanbanSteps.value!.find(item => item.step.id === fromStepId)!
  const toStep = kanbanSteps.value!.find(item => item.step.id === toStepId)!

  transferPositionCandidate(positionCandidateId, fromStep, toStep)

  loading.value = true

  const result = await handle(() => api.positionCandidate.setStep(
    props.position.id,
    positionCandidateId,
    toStepId,
  ).then(res => res._data!.data), onSetStepError)

  loading.value = false

  if (!result.success) {
    transferPositionCandidate(positionCandidateId, toStep, fromStep)

    return null
  }

  const { positionCandidate } = result.result

  toStep.positionCandidates.splice(toStep.positionCandidates.findIndex(item => item.id === positionCandidateId), 1, positionCandidate)

  return { positionCandidate, fromStep, toStep }
}

function needsStepAction({ positionCandidate, fromStep, toStep }: KanbanMoveResult): boolean {
  // the action is offered only when the candidate moves forward in the pipeline
  // to a step triggering an action, which the candidate does not have yet
  if (fromStep.step.order >= toStep.step.order || !toStep.step.triggersAction) {
    return false
  }

  return !positionCandidate.actions.some((item) => {
    return item.positionProcessStepId === toStep.step.id
      && item.type === toStep.step.triggersAction
  })
}

function onCreateAction(action: ACTION_TYPE, positionCandidate: PositionCandidate): void {
  actionStoreModal.value!.open(action, [positionCandidate])
}

function onPositionProcessStepSetOrder(): void {
  positionProcessStepSetOrderModal.value!.open(_.map(kanbanSteps.value, 'step'))
}

function onPositionProcessStepOrderSet(newOrder: Record<number, number>): void {
  const compareFn = (a: KanbanStep, b: KanbanStep): number => {
    const orderA = newOrder[a.step.id]!
    const orderB = newOrder[b.step.id]!
    return orderA - orderB
  }
  kanbanSteps.value!.sort(compareFn)
}

function onCreatePositionProcessStep(): void {
  positionProcessStepStoreModal.value!.open()
}

function onPositionProcessStepCreated(positionProcessStep: PositionProcessStep): void {
  kanbanSteps.value!.push({
    step: positionProcessStep,
    count: 0,
    positionCandidates: [],
  })
}

function onEvent(event: KanbanEvent): void {
  if (event.event === 'positionCandidateUpdated') {
    void refreshPositionCandidate(event.id)
  }
  else if (event.event === 'positionCandidateMoveRequested') {
    moveModal.value!.open([event.positionCandidate])
  }
  else if (event.event === 'positionCandidateSelectionToggled') {
    toggleSelectedPositionCandidate(event.id)
  }
  else if (event.event === 'positionProcessStepDeleted') {
    deletePositionProcessStep(event.positionProcessStepId)
  }
  else {
    updatePositionProcessStep(event.positionProcessStep)
  }
}

function deletePositionProcessStep(positionProcessStepId: number): void {
  kanbanSteps.value = kanbanSteps.value!.filter(item => item.step.id !== positionProcessStepId)
}

function updatePositionProcessStep(positionProcessStep: PositionProcessStep): void {
  const kanbanStep = kanbanSteps.value!.find(item => item.step.id === positionProcessStep.id)

  if (kanbanStep) {
    kanbanStep.step = positionProcessStep
  }
}

async function refreshPositionCandidate(id: number): Promise<void> {
  // find kanban step containing the position candidate model
  const kanbanStep = kanbanSteps.value!.find(item => item.positionCandidates.some(i => i.id === id))

  if (!kanbanStep) {
    return
  }

  // find position candidate model directly in the kanban step
  const model = kanbanStep.positionCandidates.find(item => item.id === id)!

  loading.value = true

  const result = await handle<PositionCandidate>(
    () => api.positionCandidate.show(model.positionId, model.id).then(res => res._data!.data.positionCandidate),
  )

  if (!result.success) {
    loading.value = false
    return
  }

  const index = kanbanStep.positionCandidates.findIndex(item => item.id === model.id)

  // set new model to the kanban step
  kanbanStep.positionCandidates.splice(index, 1, result.result)

  loading.value = false
}

async function onMoveToStep(positionCandidates: PositionCandidate[], toStepId: number): Promise<void> {
  if (positionCandidates.length === 1) {
    const fromStep = findStepOfPositionCandidate(positionCandidates[0]!.id)

    if (fromStep && fromStep.step.id !== toStepId) {
      await onMove({ positionCandidateId: positionCandidates[0]!.id, fromStepId: fromStep.step.id, toStepId })
    }

    return
  }

  const movedResults: KanbanMoveResult[] = []

  for (const positionCandidate of positionCandidates) {
    const fromStep = findStepOfPositionCandidate(positionCandidate.id)

    if (!fromStep || fromStep.step.id === toStepId) {
      continue
    }

    const result = await moveToStep({ positionCandidateId: positionCandidate.id, fromStepId: fromStep.step.id, toStepId })

    if (result) {
      movedResults.push(result)
    }
  }

  stopSelecting()

  if (movedResults.length === 0) {
    return
  }

  const toStep = movedResults[0]!.toStep

  await toaster.success({
    title: {
      key: 'toast.position.kanban.setStepBulk',
      values: {
        count: movedResults.length,
        step: getProcessStepLabel(toStep.step),
      },
    },
  })

  const positionCandidatesNeedingAction = movedResults.filter(needsStepAction).map(result => result.positionCandidate)

  if (positionCandidatesNeedingAction.length > 0) {
    actionStoreModal.value!.open(toStep.step.triggersAction!, positionCandidatesNeedingAction)
  }
}

function findStepOfPositionCandidate(positionCandidateId: number): KanbanStep | undefined {
  return kanbanSteps.value!.find(kanbanStep => kanbanStep.positionCandidates.some(item => item.id === positionCandidateId))
}

function toggleSelectedPositionCandidate(positionCandidateId: number): void {
  selectedPositionCandidateIds.value = selectedPositionCandidateIds.value.includes(positionCandidateId)
    ? selectedPositionCandidateIds.value.filter(item => item !== positionCandidateId)
    : [...selectedPositionCandidateIds.value, positionCandidateId]
}

function moveSelectedPositionCandidates(): void {
  const positionCandidates = (kanbanSteps.value ?? [])
    .flatMap(kanbanStep => kanbanStep.positionCandidates)
    .filter(positionCandidate => selectedPositionCandidateIds.value.includes(positionCandidate.id))

  moveModal.value!.open(positionCandidates)
}

function stopSelecting(): void {
  selecting.value = false
  selectedPositionCandidateIds.value = []
}

function resetFilter(): void {
  filter.value = createEmptyKanbanFilter()
}

function toggleCollapsedStep(stepId: number): void {
  settings.value.collapsedStepIds = collapsedStepIds.value.includes(stepId)
    ? collapsedStepIds.value.filter(item => item !== stepId)
    : [...collapsedStepIds.value, stepId]
}

function transferPositionCandidate(positionCandidateId: number, fromStep: KanbanStep, toStep: KanbanStep): void {
  const index = fromStep.positionCandidates.findIndex(item => item.id === positionCandidateId)

  if (index === -1) {
    return
  }

  toStep.positionCandidates.push(...fromStep.positionCandidates.splice(index, 1))

  refreshCounts()
}

function refreshCounts(): void {
  for (const kanbanStep of kanbanSteps.value!) {
    kanbanStep.count = kanbanStep.positionCandidates.length
  }
}

watch(visibleSteps, () => {
  void nextTick(updateHorizontalScroll)
})
</script>
