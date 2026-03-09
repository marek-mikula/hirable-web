<template>
  <div class="space-y-3 lg:space-y-4">
    <div
      v-if="!hideActions"
      class="overflow-hidden bg-white shadow-xs rounded-md border border-gray-200"
    >
      <dl class="divide-y divide-gray-200">
        <div class="p-3 bg-gray-100">
          <h2 class="font-semibold text-gray-900">
            {{ $t('model.positionCandidate.actions') }}
          </h2>
        </div>
        <div class="p-3 space-y-3">
          <CommonWrapperButton
            v-for="action in positionCandidate.actions"
            :key="action.id"
            class="w-full rounded-md"
            @click="onUpdatePositionCandidateAction(action)"
          >
            <PositionCandidateActionCard
              :action="action"
              class="hover:border-gray-400"
            />
          </CommonWrapperButton>
        </div>
      </dl>
    </div>

    <div class="overflow-hidden bg-white shadow-xs rounded-md border border-gray-200">
      <dl class="divide-y divide-gray-200">
        <div class="p-3 flex items-center space-x-2 bg-gray-100">
          <h2 class="flex-1 min-w-0 truncate font-semibold text-gray-900">
            {{ $t('model.positionCandidate.score') }}
          </h2>
          <PositionCandidateScoreBadge
            v-if="positionCandidate.isScoreCalculated"
            :position-candidate="positionCandidate"
          />
          <PositionCandidateScoreFailedBadge v-else-if="positionCandidate.scoreFailedAt" />
          <SparklesIcon
            v-tooltip="$t('common.ai.use')"
            class="shrink-0 size-5"
          />
        </div>
        <div class="p-3">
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
            class="text-sm text-gray-500"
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
