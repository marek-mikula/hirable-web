<template>
  <div class="space-y-3 lg:space-y-4">
    <!-- filter, search and settings bar -->
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex min-w-full flex-1 items-center gap-2 sm:min-w-0">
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
          class="min-w-0 flex-1 sm:max-w-50"
          compact
          :icon="MagnifyingGlassIcon"
          :placeholder="$t('common.table.search')"
          :disabled="loading || dataLoading"
        />
        <CommonIndicator
          variant="primary"
          :number="activeFiltersCount"
        >
          <CommonButton
            v-tooltip="$t('modal.position.kanban.filter.title')"
            variant="secondary"
            :icon="FunnelIcon"
            :disabled="loading || dataLoading"
            @click="openFilterModal"
          />
        </CommonIndicator>
      </div>

      <div class="flex items-center space-x-2">
        <template v-if="selecting">
          <span class="text-sm text-muted whitespace-nowrap">
            {{ $t('page.position.detail.candidates.kanban.selected', { count: selectedPositionCandidateIds.length }) }}
          </span>
          <CommonButton
            variant="primary"
            :icon="positionCandidateOtherActionIcons.move"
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
          class="size-4.5 text-muted"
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

    <!-- columns -->
    <CommonAsyncData :async-data="asyncData">
      <template #initial>
        <div class="scrollbar-hidden flex flex-nowrap gap-3 overflow-x-auto">
          <div
            v-for="n in 5"
            :key="n"
            class="flex w-75 shrink-0 flex-col gap-2.25 rounded-section bg-canvas p-2.5"
          >
            <div class="flex items-center px-1 py-1.5">
              <div class="h-4 w-full animate-pulse rounded-full bg-raised" />
            </div>
            <div class="relative flex min-h-0 flex-1 flex-col gap-2.25">
              <div
                v-for="placeholderIndex in 7"
                :key="placeholderIndex"
                class="flex flex-col gap-2.75 rounded-card bg-surface p-3.25"
              >
                <div class="flex items-center space-x-2">
                  <div class="h-4 w-full animate-pulse rounded-full bg-raised" />
                </div>
                <div class="flex items-center justify-between">
                  <div class="h-4 w-full animate-pulse rounded-full bg-raised" />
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
            class="absolute inset-y-0 left-0 z-10 flex w-12 items-start bg-linear-to-r from-canvas to-transparent pt-2 pl-1 lg:from-panel pointer-events-none"
          >
            <CommonButton
              v-tooltip="$t('common.action.scrollLeft')"
              variant="secondary"
              :size="1"
              :icon="ChevronLeftIcon"
              class="pointer-events-auto shadow-card"
              @click="scrollLeft"
            />
          </div>

          <div
            v-if="canScrollRight"
            class="absolute inset-y-0 right-0 z-10 flex w-12 items-start justify-end bg-linear-to-l from-canvas to-transparent pt-2 pr-1 lg:from-panel pointer-events-none"
          >
            <CommonButton
              v-tooltip="$t('common.action.scrollRight')"
              variant="secondary"
              :size="1"
              :icon="ChevronRightIcon"
              class="pointer-events-auto shadow-card"
              @click="scrollRight"
            />
          </div>

          <div
            ref="columnsContainer"
            class="scrollbar-hidden flex flex-nowrap gap-3 overflow-x-auto"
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

    <PositionKanbanFilterModal
      ref="filterModal"
      @apply="applyFilter"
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
      @update-interviews="() => refresh()"
    />
  </div>
</template>

<script lang="ts" setup>
import _ from 'lodash'
import { UserPlusIcon, ArrowPathIcon, MagnifyingGlassIcon, QuestionMarkCircleIcon, ChevronLeftIcon, ChevronRightIcon, CheckCircleIcon, FunnelIcon } from '@heroicons/vue/24/outline'
import type { PositionCandidate, PositionProcessStep, PositionShow } from '~/repositories/resources'
import type { KanbanEvent, KanbanMoveEvent, KanbanMoveResult, KanbanSettings, KanbanStep } from '~/types/components/position/kanban/table.types'
import type { ActionStoreModalExpose } from '~/types/components/position/candidate/action/storeModal.types'
import type { PositionKanbanMoveModalExpose } from '~/types/components/position/kanban/moveModal.types'
import type { KanbanFilterModalData, PositionKanbanFilterModalExpose } from '~/types/components/position/kanban/filterModal.types'
import type { PositionProcessStepStoreModalExpose } from '~/types/components/position/processStep/storeModal.types'
import type { PositionProcessStepSetOrderModalExpose } from '~/types/components/position/processStep/setOrderModal.types'
import { getProcessStepLabel, isProcessStep } from '~/functions/processStep'
import { countActiveKanbanFilters, createEmptyKanbanFilter, matchesKanbanFilter, sortPositionCandidates } from '~/functions/kanban'
import { positionCandidateOtherActionIcons } from '~/config/icons'
import { positionCandidateConfig } from '~/config/positionCandidate'
import type { ACTION_TYPE } from '~/types/enums'
import { KANBAN_SORT, PROCESS_STEP, RESPONSE_CODE } from '~/types/enums'

const props = defineProps<{
  position: PositionShow
}>()

const api = useApi()
const toaster = useToaster()
const policy = usePolicy()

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
const filterModal = useTemplateRef<PositionKanbanFilterModalExpose>('filterModal')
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

const activeFiltersCount = computed<number>(() => countActiveKanbanFilters(settings.value))

const collapsedStepIds = computed<number[]>(() => {
  return settings.value.collapsedStepIds ?? (kanbanSteps.value ?? [])
    .filter(kanbanStep => isProcessStep(kanbanStep.step, PROCESS_STEP.REJECTED))
    .map(kanbanStep => kanbanStep.step.id)
})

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

function openFilterModal(): void {
  filterModal.value!.open({ filter: filter.value, sort: sort.value, hideEmpty: hideEmpty.value })
}

function applyFilter(data: KanbanFilterModalData): void {
  filter.value = { ...data.filter, search: filter.value.search }
  sort.value = data.sort
  hideEmpty.value = data.hideEmpty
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
