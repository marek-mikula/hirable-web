<template>
  <div class="space-y-3 lg:space-y-4">
    <div
      v-if="!hideActions"
      class="overflow-hidden rounded-section border border-line bg-surface"
    >
      <dl class="pb-3">
        <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
          <h2 class="text-section font-semibold text-content">
            {{ $t('model.positionCandidate.actions') }}
          </h2>
        </div>
        <div class="space-y-2 px-4.5 pt-1 pb-1.5">
          <CommonWrapperButton
            v-for="action in positionCandidate.actions"
            :key="action.id"
            class="w-full rounded-control"
            @click="onUpdatePositionCandidateAction(action)"
          >
            <PositionCandidateActionCard
              :action="action"
              class="hover:border-field"
            />
          </CommonWrapperButton>
        </div>
      </dl>
    </div>

    <div class="overflow-hidden rounded-section border border-line bg-surface">
      <dl class="pb-3">
        <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
          <CommonSectionTitle
            class="flex-1"
            :title="$t('model.positionCandidate.score')"
          />
          <PositionCandidateScoreBadge
            v-if="positionCandidate.isScoreCalculated"
            :position-candidate="positionCandidate"
          />
          <PositionCandidateScoreFailedBadge v-else-if="positionCandidate.scoreFailedAt" />
          <SparklesIcon
            v-tooltip="$t('common.ai.use')"
            class="size-4.5 shrink-0 text-muted"
          />
        </div>
        <div class="px-4.5 pt-1 pb-1.5">
          <PositionCandidateScoreInfo
            v-if="positionCandidate.isScoreCalculated"
            :position-candidate="positionCandidate"
          />
          <PositionCandidateScoreFailed
            v-else-if="positionCandidate.scoreFailedAt"
            :position="position"
            :position-candidate="positionCandidate"
            :disable-retry="disableEdit"
            @retry="newPositionCandidate => emit('retry-score', newPositionCandidate)"
          />
          <p
            v-else
            class="text-sm text-muted"
          >
            {{ $t('component.candidate.score.pending') }}
          </p>
        </div>
      </dl>
    </div>

    <InterviewList
      v-if="!hideActions && policy.interview.index(positionCandidate, position)"
      ref="interviewList"
      :position="position"
      :position-candidate="positionCandidate"
      @update="interviewsCount => emit('update-interviews', interviewsCount)"
    />

    <LazyPositionCandidateActionUpdateModal
      v-if="!hideActions"
      ref="positionCandidateActionUpdateModal"
      :position="position"
      :position-candidate="positionCandidate"
      @update="onPositionCandidateActionUpdated"
      @delete="onPositionCandidateActionDeleted"
      @update-interviews="onInterviewsChanged"
    />
  </div>
</template>

<script setup lang="ts">
import { SparklesIcon } from '@heroicons/vue/24/outline'
import type { PositionCandidate, PositionCandidateAction, PositionShow } from '~/repositories/resources'
import type { PositionCandidateActionUpdateModalExpose } from '~/types/components/position/candidate/action/showModal.types'
import type { InterviewListExpose } from '~/types/components/interview/list.types'

defineProps<{
  position: PositionShow
  positionCandidate: PositionCandidate
  disableEdit?: boolean
  hideActions?: boolean
}>()

const emit = defineEmits<{
  (e: 'update-action' | 'delete-action', positionCandidateAction: PositionCandidateAction): void
  (e: 'update-interviews', interviewsCount: number): void
  (e: 'retry-score', positionCandidate: PositionCandidate): void
}>()

const policy = usePolicy()

const positionCandidateActionUpdateModal = ref<PositionCandidateActionUpdateModalExpose>()
const interviewList = useTemplateRef<InterviewListExpose>('interviewList')

function onUpdatePositionCandidateAction(positionCandidateAction: PositionCandidateAction): void {
  positionCandidateActionUpdateModal.value!.open(positionCandidateAction.id)
}

function onPositionCandidateActionUpdated(positionCandidateAction: PositionCandidateAction): void {
  emit('update-action', positionCandidateAction)
}

function onPositionCandidateActionDeleted(positionCandidateAction: PositionCandidateAction): void {
  emit('delete-action', positionCandidateAction)
}

function onInterviewsChanged(): void {
  void interviewList.value?.reload()
}
</script>
