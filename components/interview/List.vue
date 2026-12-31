<template>
  <div class="overflow-hidden rounded-section border border-line bg-surface">
    <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
      <CommonSectionTitle
        class="flex-1"
        :title="$t('model.interview.interviews')"
      />
      <CommonButton
        v-if="policy.interview.store(positionCandidate, position)"
        variant="secondary"
        :size="1"
        :icon="SparklesIcon"
        :label="$t('component.interview.list.generate')"
        @click="generateModal!.open()"
      />
    </div>

    <div class="px-4.5 pt-1 pb-4">
      <div
        v-if="isLoading"
        class="flex justify-center"
      >
        <CommonSpinner variant="primary" />
      </div>

      <p
        v-else-if="interviews.length === 0"
        class="text-sm text-muted"
      >
        {{ $t('component.interview.list.empty') }}
      </p>

      <ul
        v-else
        class="space-y-2"
      >
        <li
          v-for="interview in interviews"
          :key="interview.id"
        >
          <CommonWrapperButton
            class="w-full rounded-control"
            @click="detailModal!.open(interview.id)"
          >
            <div class="space-y-1 rounded-control border border-strong bg-raised p-3 text-left text-sm hover:border-field">
              <div class="flex items-center gap-2">
                <span class="flex-1 min-w-0 truncate font-medium text-content">{{ interview.name }}</span>
                <LockClosedIcon
                  v-if="interview.isLocked"
                  v-tooltip="$t('component.interview.list.locked')"
                  class="size-4 shrink-0 text-subtle"
                />
              </div>
              <div class="flex flex-wrap items-center gap-2 text-xs text-muted">
                <span>{{ interview.interviewType.label }}</span>
                <span>· {{ $t('model.interview.durationMinutes', { minutes: interview.duration }) }}</span>
                <CommonBadge
                  v-if="interview.myScorecardState === INTERVIEW_SCORECARD_STATE.DRAFT"
                  :label="$t('component.interview.list.draft')"
                  variant="warning"
                />
                <CommonBadge
                  v-if="interview.submittedScorecardsCount > 0"
                  :label="$t('component.interview.list.submitted', { count: interview.submittedScorecardsCount })"
                  variant="success"
                />
              </div>
            </div>
          </CommonWrapperButton>
        </li>
      </ul>
    </div>

    <LazyInterviewGenerateModal
      v-if="policy.interview.store(positionCandidate, position)"
      ref="generateModal"
      :position="position"
      :position-candidate="positionCandidate"
      @saved="onSaved"
    />

    <LazyInterviewDetailModal
      ref="detailModal"
      :position="position"
      :position-candidate="positionCandidate"
      :interviews="interviews"
      @update="onSaved"
      @edit="onEdit"
      @delete="onDeleted"
    />
  </div>
</template>

<script setup lang="ts">
import { LockClosedIcon, SparklesIcon } from '@heroicons/vue/24/outline'
import type { Interview, InterviewShow, PositionCandidate, PositionShow } from '~/repositories/resources'
import type { InterviewGenerateModalExpose } from '~/types/components/interview/generateModal.types'
import type { InterviewDetailModalExpose } from '~/types/components/interview/detailModal.types'
import type { InterviewListExpose } from '~/types/components/interview/list.types'
import { INTERVIEW_SCORECARD_STATE } from '~/types/enums'
import { hasUnsubmittedScorecard, upsertInterview } from '~/functions/interview'

const props = defineProps<{
  position: PositionShow
  positionCandidate: PositionCandidate
}>()

const emit = defineEmits<{
  (e: 'update', interviewsCount: number): void
}>()

const api = useApi()
const policy = usePolicy()

const isLoading = ref<boolean>(false)
const interviews = ref<Interview[]>([])

const generateModal = useTemplateRef<InterviewGenerateModalExpose>('generateModal')
const detailModal = useTemplateRef<InterviewDetailModalExpose>('detailModal')

async function loadInterviews(): Promise<void> {
  isLoading.value = true

  const result = await handle(() => api.interview.index(props.position.id, props.positionCandidate.id).then(response => response._data!.data.interviews))

  isLoading.value = false

  if (result.success) {
    interviews.value = result.result
  }
}

function onSaved(interview: InterviewShow): void {
  const previousInterviews = interviews.value

  interviews.value = upsertInterview(previousInterviews, interview)

  if (interviews.value.length !== previousInterviews.length || hasUnsubmittedScorecard(interviews.value) !== hasUnsubmittedScorecard(previousInterviews)) {
    emit('update', interviews.value.length)
  }
}

function onEdit(interview: InterviewShow): void {
  detailModal.value!.close()
  generateModal.value?.open(interview)
}

function onDeleted(interviewId: number): void {
  interviews.value = interviews.value.filter(item => item.id !== interviewId)
  emit('update', interviews.value.length)
}

onMounted(() => {
  void loadInterviews()
})

defineExpose<InterviewListExpose>({
  async reload() {
    await loadInterviews()
    emit('update', interviews.value.length)
  },
})
</script>
