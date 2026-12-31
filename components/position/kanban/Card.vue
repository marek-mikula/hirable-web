<template>
  <div
    class="flex flex-col gap-2.75 rounded-card bg-surface p-3.25 shadow-card"
    :data-id="positionCandidate.id"
  >
    <!-- card header -->
    <div class="flex items-center gap-1.5">
      <FormCheckbox
        v-if="selectable"
        :model-value="selected"
        :name="`kanban-select-${positionCandidate.id}`"
        class="shrink-0"
        @update:model-value="emit('event', { event: 'positionCandidateSelectionToggled', id: positionCandidate.id })"
      />

      <!-- candidate name -->
      <CommonWrapperButton
        class="min-h-11 min-w-0 flex-1 truncate text-left text-sm font-semibold hover:underline lg:min-h-0"
        @click="onDetail"
      >
        {{ positionCandidate.candidate.fullName }}
      </CommonWrapperButton>

      <!-- drag handle button -->
      <CommonButton
        v-if="policy.positionCandidate.update(positionCandidate, position)"
        v-tooltip="$t('common.action.move')"
        :icon="ArrowsPointingOutIcon"
        :size="1"
        :disabled="disabled"
        variant="secondary"
        class="cursor-move candidate-drag-handle"
      />
    </div>

    <!-- evaluation and score -->
    <div
      v-if="showEvaluationBadge || showScorePopover || positionCandidate.scoreFailedAt"
      class="flex flex-wrap items-center gap-1.5"
    >
      <LazyPositionCandidateEvaluationBadge
        v-if="showEvaluationBadge"
        :evaluations="positionCandidate.evaluations"
      />

      <LazyPositionCandidateScorePopover
        v-if="showScorePopover"
        :position-candidate="positionCandidate"
      />
      <LazyPositionCandidateScoreFailedBadge v-else-if="positionCandidate.scoreFailedAt" />
    </div>

    <!-- latest action card if any -->
    <div
      v-if="positionCandidate.actions.length > 0"
      class="space-y-2"
    >
      <CommonWrapperButton
        v-for="action in positionCandidate.actions.slice(undefined, positionCandidateConfig.maxActionsInKanban)"
        :key="action.id"
        class="w-full rounded-control"
        @click="onUpdatePositionCandidateAction(action)"
      >
        <PositionCandidateActionCard
          :action="action"
          class="hover:border-field"
        />
      </CommonWrapperButton>

      <CommonWrapperButton
        v-if="(positionCandidate.actions.length - positionCandidateConfig.maxActionsInKanban) > 0"
        class="min-h-11 w-full text-xs text-subtle hover:text-content hover:underline lg:min-h-0"
        @click="onDetail"
      >
        {{ $t('common.action.showAll') }} (+{{ positionCandidate.actions.length - positionCandidateConfig.maxActionsInKanban }})
      </CommonWrapperButton>
    </div>

    <!-- evaluation needed from hiring manager -->
    <div
      v-if="myWaitingEvaluation"
    >
      <CommonWrapperButton
        class="flex min-h-11 w-full items-center gap-1.75 rounded-control border border-warning/30 bg-warning/10 px-2.5 py-1.75 text-control font-medium hover:bg-warning/15 lg:min-h-0"
        @click="onEvaluationEvaluate(myWaitingEvaluation)"
      >
        <ClockIcon class="size-3.75 shrink-0 text-warning" />
        <span>
          {{ $t('model.positionCandidate.waitingEvaluation') }}
        </span>
        <span class="min-w-0 flex-1 truncate text-right text-xs font-normal text-muted">
          {{ $formatter.fromNow(myWaitingEvaluation.createdAt) }}
        </span>
      </CommonWrapperButton>
    </div>

    <!-- last update timestamp, score, actions button -->
    <div class="flex flex-col gap-2.75">
      <div class="flex min-w-0 items-center gap-1.75">
        <CandidateSourceBadge
          v-if="positionCandidate.sources.length > 0"
          :source="positionCandidate.sources[0]!"
          class="truncate"
        />
        <span
          v-if="isIdle"
          class="inline-flex shrink-0 text-danger"
          role="img"
          :aria-label="$t('page.position.detail.candidates.kanban.filters.idleOnly', { days: positionCandidateConfig.maxIdleDays })"
        >
          <ExclamationCircleIcon class="size-3.5" />
        </span>
        <span
          v-tooltip="$t('model.common.updatedAt') + ': ' + $formatter.datetime(positionCandidate.updatedAt)"
          :class="['truncate text-xs', isIdle ? 'text-danger' : 'text-subtle']"
        >
          {{ $formatter.fromNow(positionCandidate.updatedAt) }}
        </span>
      </div>

      <div class="flex flex-wrap items-center gap-1.25 border-t border-line pt-2.5 empty:hidden">
        <LazyPositionCandidatePriorityDropdown
          v-if="policy.positionCandidate.setPriority(positionCandidate, position)"
          :position="position"
          :position-candidate="positionCandidate"
          :disabled="disabled"
          @update="onPositionCandidateUpdated"
        />
        <PositionCandidatePriorityBadge
          v-else-if="positionCandidate.priority !== POSITION_CANDIDATE_PRIORITY.NONE"
          :priority="positionCandidate.priority"
        />

        <CommonButton
          v-if="policy.positionCandidateEvaluation.index(positionCandidate, position) && positionCandidate.evaluations.length > 0"
          v-tooltip="$t('tooltip.position.candidate.evaluations')"
          variant="secondary"
          :size="1"
          :icon="StarIcon"
          :label="evaluationsLabel"
          :disabled="disabled"
          @click="onShowEvaluations"
        />

        <CommonButton
          v-if="policy.positionCandidateShare.store(positionCandidate, position) && positionCandidate.sharesCount > 0"
          v-tooltip="$t('tooltip.position.candidate.share')"
          variant="secondary"
          :size="1"
          :icon="ShareIcon"
          :label="positionCandidate.sharesCount"
          :disabled="disabled"
          @click="onShare"
        />

        <CommonButton
          v-if="positionCandidate.interviewsCount > 0 && policy.interview.index(positionCandidate, position)"
          v-tooltip="$t(positionCandidate.hasUnsubmittedScorecard ? 'tooltip.position.candidate.unsubmittedScorecard' : 'tooltip.position.candidate.interviews')"
          :variant="positionCandidate.hasUnsubmittedScorecard ? 'primary' : 'secondary'"
          :size="1"
          :icon="ChatBubbleLeftRightIcon"
          :label="positionCandidate.interviewsCount"
          :disabled="disabled"
          @click="onDetail"
        />

        <LazyPositionCandidateActionDropdown
          v-if="showActionDropdown"
          :position="position"
          :position-candidate="positionCandidate"
          :disabled="disabled"
          @create-action="onCreateAction"
          @share="onShare"
          @request-evaluation="onRequestEvaluation"
          @evaluate="onEvaluate"
          @generate-interview="onGenerateInterview"
          @move="onMove"
        />
      </div>
    </div>

    <Teleport to="#teleports">
      <LazyPositionCandidateDetailModal
        v-if="policy.positionCandidate.show(positionCandidate, position)"
        ref="positionCandidateDetailModal"
        :position="position"
        @update="onPositionCandidateUpdated"
        @update-candidate="onPositionCandidateUpdated"
        @close="onDetailClosed"
      />

      <PositionCandidateActionUpdateModal
        ref="positionCandidateActionUpdateModal"
        :position="position"
        :position-candidate="positionCandidate"
        @update="onPositionCandidateUpdated"
        @delete="onPositionCandidateUpdated"
        @update-interviews="onPositionCandidateUpdated"
      />

      <LazyPositionCandidateShareModal
        v-if="policy.positionCandidateShare.store(positionCandidate, position)"
        ref="positionCandidateShareModal"
        @update="onPositionCandidateUpdated"
      />

      <LazyPositionCandidateRequestEvaluationModal
        v-if="policy.positionCandidateEvaluation.request(positionCandidate, position)"
        ref="positionCandidateRequestEvaluationModal"
        @request="onPositionCandidateUpdated"
      />

      <LazyPositionCandidateEvaluateModal
        v-if="policy.positionCandidateEvaluation.store(positionCandidate, position)"
        ref="positionCandidateEvaluateModal"
        :position="position"
        @evaluate="onPositionCandidateUpdated"
      />

      <LazyInterviewGenerateModal
        v-if="policy.interview.store(positionCandidate, position)"
        ref="interviewGenerateModal"
        :position="position"
        :position-candidate="positionCandidate"
        @saved="onPositionCandidateUpdated"
      />

      <LazyPositionCandidateEvaluationsModal
        v-if="policy.positionCandidateEvaluation.index(positionCandidate, position)"
        ref="positionCandidateEvaluationsModal"
        :position="position"
        :position-candidate="positionCandidate"
        @evaluate="onEvaluationEvaluate"
        @delete="onPositionCandidateUpdated"
      />
    </Teleport>
  </div>
</template>

<script lang="ts" setup>
import _ from 'lodash'
import type {
  PositionCandidate,
  PositionCandidateAction,
  PositionCandidateEvaluation,
  PositionShow,
} from '~/repositories/resources'
import type { PositionCandidateDetailModalExpose } from '~/types/components/position/candidate/detailModal.types'
import type { KanbanEvent } from '~/types/components/position/kanban/table.types'
import type { PositionCandidateActionUpdateModalExpose } from '~/types/components/position/candidate/action/showModal.types'
import type { PositionCandidateShareModalExpose } from '~/types/components/position/candidate/shareModal.types'
import type { PositionCandidateEvaluateModalExpose } from '~/types/components/position/candidate/evaluateModal.types'
import type { PositionCandidateEvaluationsModalExpose } from '~/types/components/position/candidate/evaluationsModal.types'
import type { InterviewGenerateModalExpose } from '~/types/components/interview/generateModal.types'
import { ArrowsPointingOutIcon, ChatBubbleLeftRightIcon, ClockIcon, ExclamationCircleIcon, ShareIcon, StarIcon } from '@heroicons/vue/24/outline'
import type { ACTION_TYPE } from '~/types/enums'
import { EVALUATION_STATE, POSITION_CANDIDATE_PRIORITY } from '~/types/enums'
import { positionCandidateConfig } from '~/config/positionCandidate'
import { isPositionCandidateIdle } from '~/functions/kanban'

const props = defineProps<{
  position: PositionShow
  positionCandidate: PositionCandidate
  disabled: boolean
  selectable: boolean
  selected: boolean
}>()

const emit = defineEmits<{
  (e: 'createAction', action: ACTION_TYPE, positionCandidate: PositionCandidate): void
  (e: 'event', event: KanbanEvent): void
}>()

const { user } = useAuth<true>()
const policy = usePolicy()
const route = useRoute()
const detailPositionCandidateId = useRouteQuery<number | null>('positionCandidate', value => parseInt(value))

const positionCandidateActionUpdateModal = useTemplateRef<PositionCandidateActionUpdateModalExpose>('positionCandidateActionUpdateModal')
const positionCandidateDetailModal = useTemplateRef<PositionCandidateDetailModalExpose>('positionCandidateDetailModal')
const positionCandidateShareModal = useTemplateRef<PositionCandidateShareModalExpose>('positionCandidateShareModal')
const positionCandidateRequestEvaluationModal = useTemplateRef<PositionCandidateShareModalExpose>('positionCandidateRequestEvaluationModal')
const positionCandidateEvaluateModal = useTemplateRef<PositionCandidateEvaluateModalExpose>('positionCandidateEvaluateModal')
const positionCandidateEvaluationsModal = useTemplateRef<PositionCandidateEvaluationsModalExpose>('positionCandidateEvaluationsModal')
const interviewGenerateModal = useTemplateRef<InterviewGenerateModalExpose>('interviewGenerateModal')

const isIdle = computed<boolean>(() => isPositionCandidateIdle(props.positionCandidate))

const showEvaluationBadge = computed<boolean>(() => {
  return props.positionCandidate.evaluations.filter(item => item.state === EVALUATION_STATE.FILLED).length > 0
})

const showScorePopover = computed<boolean>(() => {
  return props.positionCandidate.isScoreCalculated
})

const evaluationsLabel = computed<string>(() => {
  if (props.positionCandidate.evaluations.length === 0) {
    return ''
  }

  const filled = props.positionCandidate.evaluations.filter(item => item.state === EVALUATION_STATE.FILLED)

  return `${filled.length}/${props.positionCandidate.evaluations.length}`
})

const showActionDropdown = computed<boolean>(() => {
  return policy.positionCandidate.update(props.positionCandidate, props.position)
    || policy.positionCandidateAction.store(props.positionCandidate, props.position)
    || policy.positionCandidateShare.store(props.positionCandidate, props.position)
    || policy.positionCandidateEvaluation.request(props.positionCandidate, props.position)
    || policy.positionCandidateEvaluation.store(props.positionCandidate, props.position)
    || policy.interview.store(props.positionCandidate, props.position)
})

const myWaitingEvaluation = computed<PositionCandidateEvaluation | null>(() => {
  return props.positionCandidate.evaluations.find(item => item.state === EVALUATION_STATE.WAITING && item.userId === user.value.id) ?? null
})

function onCreateAction(action: ACTION_TYPE): void {
  emit('createAction', action, props.positionCandidate)
}

function onShare(): void {
  positionCandidateShareModal.value!.open(props.positionCandidate)
}

function onRequestEvaluation(): void {
  positionCandidateRequestEvaluationModal.value!.open(props.positionCandidate)
}

function onEvaluationEvaluate(positionCandidateEvaluation: PositionCandidateEvaluation): void {
  positionCandidateEvaluateModal.value!.open(props.positionCandidate, positionCandidateEvaluation)
}

function onEvaluate(): void {
  positionCandidateEvaluateModal.value!.open(props.positionCandidate)
}

function onGenerateInterview(): void {
  interviewGenerateModal.value!.open()
}

function onMove(): void {
  emit('event', { event: 'positionCandidateMoveRequested', positionCandidate: props.positionCandidate })
}

function onShowEvaluations(): void {
  positionCandidateEvaluationsModal.value!.open()
}

function onDetail(): void {
  positionCandidateDetailModal.value!.open(props.positionCandidate)
}

async function onDetailClosed(): Promise<void> {
  if (detailPositionCandidateId.value !== props.positionCandidate.id) {
    return
  }

  await navigateTo({ path: route.path, query: _.omit(route.query, 'positionCandidate') }, { replace: true })
}

function onUpdatePositionCandidateAction(positionCandidateAction: PositionCandidateAction): void {
  positionCandidateActionUpdateModal.value!.open(positionCandidateAction.id)
}

function onPositionCandidateUpdated(): void {
  emit('event', { event: 'positionCandidateUpdated', id: props.positionCandidate.id })
}

watch([positionCandidateDetailModal, detailPositionCandidateId], ([detailModal, positionCandidateId]) => {
  if (detailModal && positionCandidateId === props.positionCandidate.id) {
    detailModal.open(props.positionCandidate)
  }
}, { immediate: true })
</script>
