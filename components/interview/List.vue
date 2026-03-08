<template>
  <div class="overflow-hidden bg-white shadow-xs rounded-md border border-gray-200">
    <div class="p-3 flex items-center gap-2 bg-gray-100">
      <h2 class="flex-1 min-w-0 truncate font-semibold text-gray-900">
        {{ $t('model.interview.interviews') }}
      </h2>
      <CommonButton
        v-if="policy.interview.store(positionCandidate, position)"
        variant="secondary"
        :size="1"
        :icon="SparklesIcon"
        :label="$t('component.interview.list.generate')"
        @click="generateModal!.open()"
      />
    </div>

    <div class="p-3">
      <div
        v-if="isLoading"
        class="flex justify-center"
      >
        <CommonSpinner variant="primary" />
      </div>

      <p
        v-else-if="loadedInterviews.length === 0"
        class="text-sm text-gray-500"
      >
        {{ $t('component.interview.list.empty') }}
      </p>

      <ul
        v-else
        class="space-y-2"
      >
        <li
          v-for="interview in loadedInterviews"
          :key="interview.id"
        >
          <CommonWrapperButton
            class="w-full rounded-md"
            @click="detailModal!.open(interview.id)"
          >
            <div class="rounded-md border border-gray-200 hover:border-gray-400 p-3 text-left text-sm space-y-1">
              <div class="flex items-center gap-2">
                <span class="flex-1 min-w-0 truncate font-medium text-gray-900">{{ interview.name }}</span>
                <LockClosedIcon
                  v-if="interview.isLocked"
                  v-tooltip="$t('component.interview.list.locked')"
                  class="size-4 shrink-0 text-gray-400"
                />
              </div>
              <div class="flex flex-wrap items-center gap-2 text-xs text-gray-500">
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
      :interviews="loadedInterviews"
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

const props = defineProps<{
  position: PositionShow
  positionCandidate: PositionCandidate
}>()

const emit = defineEmits<{
  (e: 'update', interviewsCount: number): void
}>()

const api = useApi()
const policy = usePolicy()

const interviews = defineModel<Interview[] | null>('interviews', { default: null })

const isLoading = ref<boolean>(false)

const generateModal = useTemplateRef<InterviewGenerateModalExpose>('generateModal')
const detailModal = useTemplateRef<InterviewDetailModalExpose>('detailModal')

const loadedInterviews = computed<Interview[]>(() => interviews.value ?? [])

async function loadInterviews(): Promise<void> {
  isLoading.value = true

  const result = await handle(() => api.interview.index(props.position.id, props.positionCandidate.id).then(response => response._data!.data.interviews))

  isLoading.value = false

  if (result.success) {
    interviews.value = result.result
  }
}

function onSaved(interview: InterviewShow): void {
  const index = loadedInterviews.value.findIndex(item => item.id === interview.id)

  if (index === -1) {
    interviews.value = [...loadedInterviews.value, interview]
    emit('update', interviews.value.length)

    return
  }

  interviews.value = loadedInterviews.value.map(item => item.id === interview.id ? interview : item)
}

function onEdit(interview: InterviewShow): void {
  detailModal.value!.close()
  generateModal.value?.open(interview)
}

function onDeleted(interviewId: number): void {
  interviews.value = loadedInterviews.value.filter(item => item.id !== interviewId)
  emit('update', interviews.value.length)
}

onMounted(() => {
  void loadInterviews()
})

defineExpose<InterviewListExpose>({
  openDetail(interviewId) {
    detailModal.value!.open(interviewId)
  },
  generate(action) {
    generateModal.value!.open(null, action)
  },
})
</script>
