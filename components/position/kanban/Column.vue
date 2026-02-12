<template>
  <div class="shrink-0 w-[350px] max-h-[calc(100dvh-17rem)] min-h-80 flex flex-col border border-gray-200 rounded-md overflow-hidden shadow-xs">
    <!-- kanban column header -->
    <div class="shrink-0 flex items-center py-2 px-2.5 bg-gray-100 border-b border-gray-200 space-x-2">
      <!-- kanban column title -->
      <h2 class="flex-1 min-w-0 text-base font-medium flex items-center space-x-1">
        <span class="truncate">
          {{ getProcessStepLabel(kanbanStep.step) }}
        </span>
        <span
          v-if="kanbanStep.count > 0 && kanbanStep.positionCandidates.length < kanbanStep.count"
          class="shrink-0"
        >
          ({{ kanbanStep.positionCandidates.length }}/{{ kanbanStep.count }})
        </span>
        <span
          v-else-if="kanbanStep.positionCandidates.length > 0"
          class="shrink-0"
        >
          ({{ kanbanStep.positionCandidates.length }})
        </span>
      </h2>

      <CommonBadge
        v-if="showJobSeats"
        v-tooltip="$t('tooltip.position.kanban.jobSeats')"
        :label="$t('page.position.detail.candidates.kanban.jobSeats', { filled: kanbanStep.count, total: position.jobSeatsNum })"
        :variant="kanbanStep.count >= position.jobSeatsNum ? 'danger' : 'secondary'"
      />

      <!-- kanban column settings button -->
      <LazyPositionKanbanColumnSettingsDropdown
        v-if="showSettingsDropdown"
        :kanban-step="kanbanStep"
        :disabled="disabled"
        @delete-process-step="onDeletePositionProcessStep"
        @update-process-step="onUpdatePositionProcessStep"
      />
    </div>

    <!-- kanban column body -->
    <div class="p-2.5 relative flex flex-col flex-1 min-h-0 overflow-y-auto">
      <div
        ref="candidateList"
        class="flex-1 min-h-0 flex-col space-y-2.5"
        :data-id="kanbanStep.step.id"
      >
        <PositionKanbanCard
          v-for="positionCandidate in kanbanStep.positionCandidates"
          :key="positionCandidate.id"
          :position="position"
          :position-candidate="positionCandidate"
          :disabled="disabled"
          @create-action="onCreateAction"
          @event="event => emit('event', event)"
        />
      </div>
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
import { getProcessStepLabel } from '~/functions/processStep'
import { isEnumValue } from '~/functions/common'
import type { KanbanEvent, KanbanMoveEvent, KanbanStep } from '~/types/components/position/kanban/table.types'
import type { ACTION_TYPE } from '~/types/enums'
import { PROCESS_STEP } from '~/types/enums'
import { TrashIcon } from '@heroicons/vue/24/outline'
import type { PositionProcessStepUpdateModalExpose } from '~/types/components/position/processStep/updateModal.types'

const props = defineProps<{
  position: PositionShow
  kanbanStep: KanbanStep
  disabled: boolean
  scrollContainer: HTMLElement | null
}>()

const emit = defineEmits<{
  (e: 'move', event: KanbanMoveEvent): void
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

const showJobSeats = computed<boolean>(() => {
  const { step } = props.kanbanStep.step

  return isEnumValue(PROCESS_STEP, step) && step === PROCESS_STEP.PLACEMENT && policy.position.update(props.position)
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
