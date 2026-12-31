<template>
  <CommonModal
    :open="opened"
    :title="interview?.name ?? ''"
    :title-icon="ChatBubbleLeftRightIcon"
    width="full"
    @close="close"
    @hidden="clear"
  >
    <template #title-actions>
      <template v-if="interview">
        <CommonButton
          v-if="canUpdate && !interview.isLocked"
          variant="secondary"
          class="shrink-0"
          :size="2"
          :icon="SparklesIcon"
          :label="$t('modal.interview.detail.edit')"
          @click="emit('edit', interview)"
        />
        <CommonButton
          v-if="canDelete"
          variant="danger"
          class="shrink-0"
          :size="2"
          :icon="TrashIcon"
          :label="$t('common.action.delete')"
          :loading="isDeleting"
          @click="deleteInterview"
        />
      </template>
    </template>

    <template #content>
      <div
        v-if="isLoading"
        class="p-4 flex justify-center"
      >
        <CommonSpinner
          variant="primary"
          size="size-8"
        />
      </div>

      <div
        v-else-if="interview && interview.currentVersion"
        class="p-3 lg:p-4 space-y-4"
      >
        <div class="flex flex-wrap items-center gap-2 text-sm text-muted">
          <CommonBadge
            :label="interview.interviewType.label"
            variant="secondary"
          />
          <span>{{ $t('model.interview.durationMinutes', { minutes: interview.duration }) }}</span>
          <span v-if="interview.user">· {{ interview.user.fullName }}</span>
          <CommonBadge
            v-tooltip="$t('modal.interview.detail.coreHint')"
            :label="interview.sameCoreCount > 0 ? $t('modal.interview.detail.sameCore', { count: interview.sameCoreCount }) : $t('modal.interview.detail.ownCore')"
            :variant="interview.sameCoreCount > 0 ? 'success' : 'warning'"
          />
        </div>

        <InterviewActionSelect
          v-model="actionId"
          class="max-w-sm"
          :position-candidate="positionCandidate"
          :interviews="interviews"
          :interview-id="interview.id"
          :disabled="!canUpdate || isLinking"
          @change="linkAction"
        />

        <div class="flex w-fit max-w-full gap-1 overflow-x-auto rounded-control border border-line bg-canvas p-1">
          <button
            v-for="tab in tabs"
            :key="tab"
            type="button"
            :class="[
              'min-h-11 shrink-0 rounded-item px-3.5 py-1.75 text-sm font-medium lg:min-h-0',
              tab === activeTab ? 'bg-raised text-content' : 'text-muted hover:text-content',
            ]"
            @click="activeTab = tab"
          >
            {{ $t(`modal.interview.detail.tabs.${tab}`) }}
          </button>
        </div>

        <InterviewStructure
          v-if="activeTab === 'structure'"
          :structure="interview.currentVersion.structure"
          :requirements="position.requirements"
        />

        <CommonForm
          v-else-if="activeTab === 'scorecard'"
          id="interview-scorecard-form"
          v-slot="{ isLoading: isSubmitting, firstError }"
          :handler="scorecardHandler"
          class="space-y-4"
        >
          <CommonAlert
            v-if="isScorecardSubmitted"
            variant="success"
            :title="$t('modal.interview.detail.scorecardSubmitted')"
          />
          <InterviewStructure
            v-model:answers="answers"
            :structure="interview.currentVersion.structure"
            :requirements="position.requirements"
            :disabled="isScorecardSubmitted || isSubmitting"
            editable
          />
          <FormTextarea
            v-model="scorecardNote"
            name="note"
            :label="$t('model.interview.overallNote')"
            :error="firstError('note')"
            :maxlength="interviewConfig.maxNoteLength"
            :disabled="isScorecardSubmitted || isSubmitting"
          />
          <div
            v-if="!isScorecardSubmitted"
            class="flex flex-wrap justify-end gap-2"
          >
            <CommonButton
              type="submit"
              variant="secondary"
              :label="$t('modal.interview.detail.saveDraft')"
              :loading="isSubmitting && !isSubmitRequested"
              :disabled="isSubmitting"
              @click="isSubmitRequested = false"
            />
            <CommonButton
              type="submit"
              :icon="CheckIcon"
              :label="$t('modal.interview.detail.submit')"
              :loading="isSubmitting && isSubmitRequested"
              :disabled="isSubmitting"
              @click="isSubmitRequested = true"
            />
          </div>
        </CommonForm>

        <div
          v-else
          class="space-y-4"
        >
          <p
            v-if="interview.result === null"
            class="text-sm text-muted"
          >
            {{ $t('modal.interview.detail.resultHidden') }}
          </p>

          <template v-else>
            <dl class="grid grid-cols-3 gap-3 text-sm">
              <div class="rounded-card border border-line bg-surface p-3.5">
                <dt class="text-muted">
                  {{ $t('model.interview.total') }}
                </dt>
                <dd class="text-title font-semibold text-content">
                  {{ formatInterviewScore(interview.result.total) }}
                </dd>
              </div>
              <div class="rounded-card border border-line bg-surface p-3.5">
                <dt class="text-muted">
                  {{ $t('model.interview.coverage') }}
                </dt>
                <dd class="text-title font-semibold text-content">
                  {{ interview.result.coverage }} %
                </dd>
              </div>
              <div class="rounded-card border border-line bg-surface p-3.5">
                <dt class="text-muted">
                  {{ $t('model.interview.scorecards') }}
                </dt>
                <dd class="text-title font-semibold text-content">
                  {{ interview.result.scorecards }}
                </dd>
              </div>
            </dl>

            <InterviewStructure
              :structure="interview.currentVersion.structure"
              :requirements="position.requirements"
              :result="interview.result"
            />

            <section
              v-for="submittedScorecard in interview.scorecards ?? []"
              :key="submittedScorecard.id"
              class="space-y-1 rounded-card border border-line bg-surface p-3.5 text-sm"
            >
              <h3 class="font-medium text-content">
                {{ submittedScorecard.user.fullName }}
              </h3>
              <p
                v-if="submittedScorecard.note"
                class="text-muted whitespace-pre-line"
              >
                {{ submittedScorecard.note }}
              </p>
              <ul class="text-muted">
                <li
                  v-for="answer in submittedScorecard.answers.filter(item => item.note)"
                  :key="answer.key"
                >
                  <span class="font-medium">{{ getQuestionText(interview.currentVersion.structure, answer.key) }}:</span> {{ answer.note }}
                </li>
              </ul>
            </section>
          </template>
        </div>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { ChatBubbleLeftRightIcon, CheckIcon, SparklesIcon, TrashIcon } from '@heroicons/vue/24/outline'
import type { FormHandler } from '~/types/components/common/form.types'
import type { Interview, InterviewAnswer, InterviewScorecard, InterviewShow, InterviewStructure, PositionCandidate, PositionShow } from '~/repositories/resources'
import type { SelectValue } from '~/types/components/form/select.types'
import type { InterviewDetailModalExpose } from '~/types/components/interview/detailModal.types'
import { formatInterviewScore, getInterviewQuestions, toScorecardAnswers } from '~/functions/interview'
import { interviewConfig } from '~/config/interview'

type Tab = 'structure' | 'scorecard' | 'result'

const props = defineProps<{
  position: PositionShow
  positionCandidate: PositionCandidate
  interviews: Interview[]
}>()

const emit = defineEmits<{
  (e: 'update' | 'edit', interview: InterviewShow): void
  (e: 'delete', interviewId: number): void
}>()

const api = useApi()
const policy = usePolicy()
const toaster = useToaster()
const modalConfirm = useModalConfirm()
const { t } = useI18n()

const opened = ref<boolean>(false)
const isLoading = ref<boolean>(false)
const isDeleting = ref<boolean>(false)
const isLinking = ref<boolean>(false)
const isSubmitRequested = ref<boolean>(false)
const interview = ref<InterviewShow | null>(null)
const scorecard = ref<InterviewScorecard | null>(null)
const answers = ref<InterviewAnswer[]>([])
const scorecardNote = ref<string | null>(null)
const actionId = ref<SelectValue>(null)
const activeTab = ref<Tab>('structure')

const canUpdate = computed<boolean>(() => interview.value !== null && policy.interview.update(interview.value, props.positionCandidate, props.position))

const canDelete = computed<boolean>(() => interview.value !== null && policy.interview.delete(interview.value, props.positionCandidate, props.position))

const canScore = computed<boolean>(() => interview.value !== null && policy.interview.score(interview.value, props.positionCandidate, props.position))

const isScorecardSubmitted = computed<boolean>(() => scorecard.value?.isSubmitted ?? false)

const tabs = computed<Tab[]>(() => canScore.value ? ['structure', 'scorecard', 'result'] : ['structure', 'result'])

const scorecardHandler: FormHandler = {
  async onSubmit(): Promise<void> {
    if (isSubmitRequested.value) {
      const confirmed = await modalConfirm.showConfirmModalPromise({
        title: t('modal.interview.detail.submitConfirm.title'),
        text: t('modal.interview.detail.submitConfirm.text'),
      })

      if (!confirmed) {
        return
      }
    }

    const current = interview.value!

    const response = await api.interview.updateScorecard(props.position.id, props.positionCandidate.id, current.id, {
      note: scorecardNote.value,
      answers: answers.value,
      submit: isSubmitRequested.value,
    })

    scorecard.value = response._data!.data.interviewScorecard
    void toaster.success({ title: isSubmitRequested.value ? 'toast.interview.scorecardSubmitted' : 'toast.interview.scorecardSaved' })

    await loadInterview(current.id)
  },
}

function getQuestionText(structure: InterviewStructure, key: string): string {
  return getInterviewQuestions(structure).find(question => question.key === key)?.text ?? key
}

async function loadInterview(interviewId: number): Promise<void> {
  const result = await handle(() => api.interview.show(props.position.id, props.positionCandidate.id, interviewId).then(response => response._data!.data.interview))

  if (result.success) {
    setInterview(result.result)
  }
}

function setInterview(newInterview: InterviewShow): void {
  interview.value = newInterview
  actionId.value = newInterview.actionId
  emit('update', newInterview)
}

async function linkAction(newActionId: number | null): Promise<void> {
  const current = interview.value!

  isLinking.value = true

  const result = await handle(() => api.interview.update(props.position.id, props.positionCandidate.id, current.id, {
    name: current.name,
    actionId: newActionId,
    versionId: current.currentVersionId,
  }).then(response => response._data!.data.interview))

  isLinking.value = false

  if (!result.success) {
    actionId.value = current.actionId

    return
  }

  setInterview(result.result)
  void toaster.success({ title: newActionId === null ? 'toast.interview.actionUnlinked' : 'toast.interview.actionLinked' })
}

async function loadScorecard(currentInterview: InterviewShow): Promise<void> {
  if (!canScore.value || currentInterview.currentVersion === null) {
    return
  }

  const result = await handle(() => api.interview.scorecard(props.position.id, props.positionCandidate.id, currentInterview.id).then(response => response._data!.data.interviewScorecard))

  scorecard.value = result.success ? result.result : null
  answers.value = toScorecardAnswers(currentInterview.currentVersion.structure, scorecard.value)
  scorecardNote.value = scorecard.value?.note ?? null
}

async function deleteInterview(): Promise<void> {
  const current = interview.value!

  const confirmed = await modalConfirm.showConfirmModalPromise({
    title: t('modal.interview.detail.deleteConfirm.title'),
    text: t('modal.interview.detail.deleteConfirm.text', { name: current.name }),
  })

  if (!confirmed) {
    return
  }

  isDeleting.value = true

  const result = await handle(() => api.interview.delete(props.position.id, props.positionCandidate.id, current.id))

  isDeleting.value = false

  if (result.success) {
    void toaster.success({ title: 'toast.interview.delete' })
    emit('delete', current.id)
    close()
  }
}

async function open(interviewId: number): Promise<void> {
  activeTab.value = 'structure'
  opened.value = true
  isLoading.value = true

  await loadInterview(interviewId)

  if (interview.value) {
    await loadScorecard(interview.value)
  }

  isLoading.value = false
}

function close(): void {
  opened.value = false
}

function clear(): void {
  interview.value = null
  scorecard.value = null
  answers.value = []
  scorecardNote.value = null
  actionId.value = null
}

defineExpose<InterviewDetailModalExpose>({
  open: interviewId => void open(interviewId),
  close,
})
</script>
