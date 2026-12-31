<template>
  <div :class="['flex max-h-[calc(100dvh-18rem)] min-h-80 shrink-0 flex-col overflow-hidden rounded-section border border-line bg-canvas lg:border-transparent', collapsed ? 'w-13 lg:w-11' : 'w-75']">
    <!-- kanban column header -->
    <div :class="['flex shrink-0 items-center gap-1.5 pt-2.5', collapsed ? 'flex-col px-0' : 'px-3 pb-2.25']">
      <CommonButton
        v-tooltip="$t(collapsed ? 'common.action.expand' : 'common.action.collapse')"
        variant="blank"
        :size="1"
        :icon="collapsed ? ChevronDoubleRightIcon : ChevronDoubleLeftIcon"
        @click="emit('toggleCollapse')"
      />

      <!-- kanban column title -->
      <h2 :class="['flex min-w-0 items-center text-sm font-semibold', collapsed ? '[writing-mode:vertical-rl] gap-y-1' : 'flex-1 gap-1.5']">
        <span class="truncate">
          {{ getProcessStepLabel(kanbanStep.step) }}
        </span>
        <span
          v-if="kanbanStep.count > 0 && kanbanStep.positionCandidates.length < kanbanStep.count"
          class="shrink-0 text-control font-normal text-subtle"
        >
          ({{ kanbanStep.positionCandidates.length }}/{{ kanbanStep.count }})
        </span>
        <span
          v-else-if="kanbanStep.positionCandidates.length > 0"
          class="shrink-0 text-control font-normal text-subtle"
        >
          ({{ kanbanStep.positionCandidates.length }})
        </span>
      </h2>

      <CommonBadge
        v-if="showJobSeats && !collapsed"
        v-tooltip="$t('tooltip.position.kanban.jobSeats')"
        :label="$t('page.position.detail.candidates.kanban.jobSeats', { filled: kanbanStep.count, total: position.jobSeatsNum })"
        :variant="kanbanStep.count >= position.jobSeatsNum ? 'danger' : 'secondary'"
      />

      <!-- kanban column settings button -->
      <LazyPositionKanbanColumnSettingsDropdown
        v-if="showSettingsDropdown && !collapsed"
        :kanban-step="kanbanStep"
        :disabled="disabled"
        @delete-process-step="onDeletePositionProcessStep"
        @update-process-step="onUpdatePositionProcessStep"
      />
    </div>

    <!-- kanban column body -->
    <div :class="['relative flex flex-col flex-1 min-h-0 overflow-y-auto', collapsed ? '' : 'px-2.5 pb-2.5']">
      <div
        ref="candidateList"
        class="min-h-0 flex-1 flex-col space-y-2.25"
        :data-id="kanbanStep.step.id"
      >
        <PositionKanbanCard
          v-for="positionCandidate in visiblePositionCandidates"
          :key="positionCandidate.id"
          :position="position"
          :position-candidate="positionCandidate"
          :disabled="disabled"
          :selectable="selectable"
          :selected="selectedIds.includes(positionCandidate.id)"
          @create-action="onCreateAction"
          @event="event => emit('event', event)"
        />
      </div>

      <CommonButton
        v-if="hiddenPositionCandidatesCount > 0"
        variant="secondary"
        class="mt-2.5 w-full justify-center"
        :size="1"
        :label="$t('page.position.detail.candidates.kanban.showMore', { count: hiddenPositionCandidatesCount })"
        @click="visibleLimit += positionCandidateConfig.kanbanColumnPageSize"
      />
    </div>

    <Teleport to="#teleports">
      <LazyPositionProcessStepUpdateModal
        v-if="policy.positionProcessStep.update(kanbanStep.step, position)"
        ref="positionProcessStepUpdateModal"
        :position="position"
        @update="onPositionProcessStepUpdated"
      />
    </Teleport>
  </div>
</template>

<script lang="ts" setup>
import type {
  PositionCandidate,
  PositionShow,
  PositionProcessStep,
} from '~/repositories/resources'
import { getProcessStepLabel, isProcessStep } from '~/functions/processStep'
import type { KanbanEvent, KanbanMoveEvent, KanbanStep } from '~/types/components/position/kanban/table.types'
import type { ACTION_TYPE } from '~/types/enums'
import { PROCESS_STEP } from '~/types/enums'
import { positionCandidateConfig } from '~/config/positionCandidate'
import { ChevronDoubleLeftIcon, ChevronDoubleRightIcon, TrashIcon } from '@heroicons/vue/24/outline'
import type { PositionProcessStepUpdateModalExpose } from '~/types/components/position/processStep/updateModal.types'

const props = defineProps<{
  position: PositionShow
  kanbanStep: KanbanStep
  disabled: boolean
  scrollContainer: HTMLElement | null
  collapsed: boolean
  selectable: boolean
  selectedIds: number[]
}>()

const emit = defineEmits<{
  (e: 'move', event: KanbanMoveEvent): void
  (e: 'toggleCollapse'): void
  (e: 'createAction', action: ACTION_TYPE, positionCandidate: PositionCandidate): void
  (e: 'event', event: KanbanEvent): void
}>()

const policy = usePolicy()
const modalConfirm = useModalConfirm()
const toaster = useToaster()
const api = useApi()
const { t } = useI18n()

const positionProcessStepUpdateModal = ref<PositionProcessStepUpdateModalExpose>()
const candidateList = useTemplateRef<HTMLElement>('candidateList')

useSortable(candidateList, {
  group: 'positionCandidates',
  handle: '.candidate-drag-handle',
  sort: false,
  emptyInsertThreshold: 50,
  scroll: () => props.scrollContainer,
  scrollSensitivity: 80,
  scrollSpeed: 20,
  forceFallback: true,
  fallbackOnBody: true,
  disabled: () => props.disabled,
  onAdd: ({ item, from }) => {
    emit('move', {
      positionCandidateId: parseInt(item.dataset.id!),
      fromStepId: parseInt(from.dataset.id!),
      toStepId: props.kanbanStep.step.id,
    })
  },
})

const visibleLimit = ref<number>(positionCandidateConfig.kanbanColumnPageSize)

const visiblePositionCandidates = computed<PositionCandidate[]>(() => {
  return props.collapsed ? [] : props.kanbanStep.positionCandidates.slice(0, visibleLimit.value)
})

const hiddenPositionCandidatesCount = computed<number>(() => {
  return props.collapsed ? 0 : Math.max(0, props.kanbanStep.positionCandidates.length - visibleLimit.value)
})

const showJobSeats = computed<boolean>(() => {
  return isProcessStep(props.kanbanStep.step, PROCESS_STEP.PLACEMENT) && policy.position.update(props.position)
})

const showSettingsDropdown = computed<boolean>(() => {
  return policy.positionProcessStep.update(props.kanbanStep.step, props.position)
})

function onCreateAction(action: ACTION_TYPE, positionCandidate: PositionCandidate): void {
  emit('createAction', action, positionCandidate)
}

async function onDeletePositionProcessStep(): Promise<void> {
  const hasCandidates = props.kanbanStep.positionCandidates.length > 0

  const confirmed = await modalConfirm.showConfirmModalPromise({
    title: t('modal.position.processStep.delete.title'),
    text: hasCandidates
      ? t('modal.position.processStep.delete.removeCandidates')
      : t('modal.position.processStep.delete.text'),
    confirmButtonText: hasCandidates
      ? t('common.action.understand')
      : undefined,
    titleIcon: TrashIcon,
    manual: true,
  })

  if (!confirmed) {
    return
  }

  if (hasCandidates) {
    modalConfirm.hideConfirmModal()
    return
  }

  modalConfirm.setLoading(true)

  const result = await handle(async () => api.positionProcessStep.delete(props.position.id, props.kanbanStep.step.id))

  modalConfirm.setLoading(false)
  modalConfirm.hideConfirmModal()

  if (!result.success) {
    return
  }

  await toaster.success({
    title: 'toast.position.processStep.delete',
  })

  emit('event', {
    event: 'positionProcessStepDeleted',
    positionProcessStepId: props.kanbanStep.step.id,
  })
}

function onUpdatePositionProcessStep(): void {
  positionProcessStepUpdateModal.value!.open(props.kanbanStep.step)
}

function onPositionProcessStepUpdated(positionProcessStep: PositionProcessStep): void {
  emit('event', {
    event: 'positionProcessStepUpdated',
    positionProcessStep,
  })
}
</script>
