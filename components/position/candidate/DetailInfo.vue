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
          <div
            v-for="action in positionCandidate.actions"
            :key="action.id"
            class="space-y-1.5"
          >
            <CommonWrapperButton
              class="w-full rounded-md"
              @click="onUpdatePositionCandidateAction(action)"
            >
              <PositionCandidateActionCard
                :action="action"
                class="hover:border-gray-400"
              />
            </CommonWrapperButton>
            <template v-if="interviews !== null && action.type === ACTION_TYPE.INTERVIEW">
              <CommonButton
                v-if="getActionInterview(action)"
                variant="secondary"
                class="w-full"
                :size="1"
                :icon="ChatBubbleLeftRightIcon"
                :label="$t('component.interview.list.openForAction', { name: getActionInterview(action)!.name })"
                @click="interviewList!.openDetail(getActionInterview(action)!.id)"
              />
              <CommonButton
                v-else-if="policy.interview.store(positionCandidate, position)"
                variant="secondary"
                class="w-full"
                :size="1"
                :icon="SparklesIcon"
                :label="$t('component.interview.list.generateForAction')"
                @click="interviewList!.generate(action)"
              />
            </template>
          </div>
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
      v-model:interviews="interviews"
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
    />
  </div>
</template>

<script setup lang="ts">
import { ChatBubbleLeftRightIcon, SparklesIcon } from '@heroicons/vue/24/outline'
import type { Interview, PositionCandidate, PositionCandidateAction, PositionShow } from '~/repositories/resources'
import type { PositionCandidateActionUpdateModalExpose } from '~/types/components/position/candidate/action/showModal.types'
import type { InterviewListExpose } from '~/types/components/interview/list.types'
import { ACTION_TYPE } from '~/types/enums'

defineProps<{
  position: PositionShow
  positionCandidate: PositionCandidate
  disableEdit?: boolean
  hideActions?: boolean
}>()

const emit = defineEmits<{
  (e: 'update-action' | 'delete-action', positionCandidateAction: PositionCandidateAction): void
  (e: 'update-interviews', interviewsCount: number): void
}>()

const policy = usePolicy()

const interviews = ref<Interview[] | null>(null)

const positionCandidateActionUpdateModal = ref<PositionCandidateActionUpdateModalExpose>()
const interviewList = useTemplateRef<InterviewListExpose>('interviewList')

function getActionInterview(action: PositionCandidateAction): Interview | null {
  return interviews.value?.find(interview => interview.actionId === action.id) ?? null
}

function onUpdatePositionCandidateAction(positionCandidateAction: PositionCandidateAction): void {
  positionCandidateActionUpdateModal.value!.open(positionCandidateAction.id)
}

function onPositionCandidateActionUpdated(positionCandidateAction: PositionCandidateAction): void {
  emit('update-action', positionCandidateAction)
}

function onPositionCandidateActionDeleted(positionCandidateAction: PositionCandidateAction): void {
  emit('delete-action', positionCandidateAction)
}
</script>
