<template>
  <CommonModal
    :open="opened"
    :title="$t('modal.interview.generate.title', { candidate: positionCandidate.candidate.fullName })"
    :title-icon="SparklesIcon"
    width="full"
    dialog-class="h-[calc(100dvh-2rem)] flex flex-col"
    @close="close"
  >
    <template #content>
      <div class="flex-1 min-h-0 flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
        <InterviewGeneratePreview
          v-model:index="selectedIndex"
          class="lg:flex-1 lg:min-w-0 lg:overflow-hidden"
          :versions="versions"
          :current-version-id="interview?.currentVersionId ?? null"
          :requirements="position.requirements"
          :locked="isLocked"
          :loading="isLoading || isGenerating"
          @accept="accept"
        />

        <div class="shrink-0 lg:w-96 border-t lg:border-t-0 lg:border-l border-gray-200 bg-white lg:overflow-y-auto">
          <CommonAlert
            v-if="isLocked"
            class="m-4"
            variant="info"
            :title="$t('modal.interview.generate.locked')"
          />

          <div
            v-else-if="isLoading"
            class="p-4 flex justify-center"
          >
            <CommonSpinner
              variant="primary"
              size="size-8"
            />
          </div>

          <CommonForm
            v-else-if="isGenerateFormShown"
            id="interview-generate-form"
            v-slot="{ isLoading: isSubmitting, firstError }"
            :handler="generateHandler"
            class="p-4 space-y-3"
          >
            <FormInput
              v-if="interview === null"
              v-model="name"
              name="name"
              :label="$t('model.interview.name')"
              :placeholder="$t('modal.interview.generate.namePlaceholder')"
              :error="firstError('name')"
              :maxlength="255"
            />

            <FormSelect
              v-model="interviewType"
              name="interviewType"
              :label="$t('model.interview.interviewType')"
              :error="firstError('interviewType')"
              :options="interviewTypeOptions"
              hide-search
              required
              @change="preselectBase"
            />

            <FormSelect
              v-model="duration"
              name="duration"
              :label="$t('model.interview.duration')"
              :error="firstError('duration')"
              :options="durationOptions"
              hide-search
              disable-empty
              required
            />

            <FormSelect
              v-if="interview === null && actionOptions.length > 0"
              v-model="actionId"
              name="actionId"
              :label="$t('model.interview.action')"
              :error="firstError('actionId')"
              :options="actionOptions"
              hide-search
            />

            <FormSelect
              v-if="baseOptions.length > 0"
              v-model="baseInterviewId"
              name="baseInterviewId"
              :label="$t('model.interview.baseInterview')"
              :hint="baseInterviewId ? $t('modal.interview.generate.baseHint') : $t('modal.interview.generate.ownCoreHint')"
              :error="firstError('baseInterviewId')"
              :options="baseOptions"
              :empty-label="$t('modal.interview.generate.ownCore')"
              hide-search
            />

            <FormTextarea
              v-model="note"
              name="message"
              height="h-32"
              :label="$t('model.interview.note')"
              :placeholder="$t('modal.interview.generate.notePlaceholder')"
              :error="firstError('message')"
              :maxlength="interviewConfig.maxMessageLength"
            />

            <div class="flex items-center gap-2">
              <CommonButton
                v-if="versions.length > 0"
                variant="secondary"
                :label="$t('common.action.back')"
                :disabled="isSubmitting"
                @click="isGenerateFormRequested = false"
              />
              <CommonButton
                type="submit"
                class="flex-1"
                :icon="SparklesIcon"
                :label="$t('modal.interview.generate.generate')"
                :loading="isSubmitting"
              />
            </div>
          </CommonForm>

          <div
            v-else
            class="p-4 space-y-4"
          >
            <InterviewGenerateHistory
              v-model:index="selectedIndex"
              :versions="versions"
              :current-version-id="interview?.currentVersionId ?? null"
              :disabled="isGenerating"
            />

            <CommonForm
              id="interview-revise-form"
              v-slot="{ isLoading: isSubmitting, firstError }"
              :handler="reviseHandler"
              class="space-y-3"
            >
              <FormTextarea
                v-model="message"
                name="message"
                height="h-32"
                :label="$t('model.interview.message')"
                :placeholder="$t('modal.interview.generate.messagePlaceholder')"
                :hint="$t('modal.interview.generate.messageHint', { number: selectedIndex + 1 })"
                :error="firstError('message')"
                :maxlength="interviewConfig.maxMessageLength"
                required
              />

              <CommonButton
                type="submit"
                class="w-full"
                :icon="PaperAirplaneIcon"
                :label="$t('modal.interview.generate.revise')"
                :loading="isSubmitting"
              />
            </CommonForm>

            <CommonButton
              variant="secondary"
              class="w-full"
              :icon="SparklesIcon"
              :label="$t('modal.interview.generate.newGeneration')"
              :disabled="isGenerating"
              @click="isGenerateFormRequested = true"
            />
          </div>
        </div>
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { PaperAirplaneIcon, SparklesIcon } from '@heroicons/vue/24/outline'
import type { FormHandler } from '~/types/components/common/form.types'
import type {
  Interview,
  InterviewBase,
  InterviewShow,
  InterviewVersion,
  PositionCandidate,
  PositionCandidateAction,
  PositionShow,
} from '~/repositories/resources'
import type { SelectOption } from '~/types/common'
import type { SelectValue } from '~/types/components/form/select.types'
import type { InterviewGenerateModalExpose } from '~/types/components/interview/generateModal.types'
import { ACTION_TYPE, CLASSIFIER_TYPE } from '~/types/enums'
import { createClassifierOptionLoader } from '~/functions/classifier'
import { interviewConfig } from '~/config/interview'

const props = defineProps<{
  position: PositionShow
  positionCandidate: PositionCandidate
}>()

const emit = defineEmits<{
  (e: 'saved', interview: InterviewShow): void
}>()

const api = useApi()
const toaster = useToaster()
const { t } = useI18n()
const { $formatter } = useNuxtApp()

const opened = ref<boolean>(false)
const isLoading = ref<boolean>(false)
const isGenerating = ref<boolean>(false)
const isGenerateFormRequested = ref<boolean>(false)
const interview = ref<Interview | null>(null)
const versions = ref<InterviewVersion[]>([])
const bases = ref<InterviewBase[]>([])
const interviewTypeOptions = ref<SelectOption[]>([])
const selectedIndex = ref<number>(0)
const name = ref<string | null>(null)
const interviewType = ref<SelectValue>(null)
const duration = ref<SelectValue>(interviewConfig.defaultDuration)
const actionId = ref<SelectValue>(null)
const baseInterviewId = ref<SelectValue>(null)
const note = ref<string | null>(null)
const message = ref<string | null>(null)

const isLocked = computed<boolean>(() => interview.value?.isLocked ?? false)

const isGenerateFormShown = computed<boolean>(() => isGenerateFormRequested.value || versions.value.length === 0)

const durationOptions = computed<SelectOption[]>(() => interviewConfig.durations.map(minutes => ({
  value: minutes,
  label: { key: 'model.interview.durationMinutes', values: { minutes } },
  translate: true,
})))

const actionOptions = computed<SelectOption[]>(() => props.positionCandidate.actions
  .filter(action => action.type === ACTION_TYPE.INTERVIEW)
  .map(action => ({
    value: action.id,
    label: [action.interviewType?.label ?? t('model.positionCandidateAction.types.interview'), action.date ? $formatter.date(action.date) : null].filter(Boolean).join(' – '),
  })))

const baseOptions = computed<SelectOption[]>(() => bases.value.map(base => ({
  value: base.id,
  label: [base.name, base.interviewType.label, base.user?.fullName].filter(Boolean).join(' · '),
})))

const generateHandler: FormHandler = {
  async onSubmit(): Promise<void> {
    isGenerating.value = true

    try {
      const data = {
        interviewType: interviewType.value === null ? null : String(interviewType.value),
        duration: duration.value === null ? null : Number(duration.value),
        baseInterviewId: baseInterviewId.value === null ? null : Number(baseInterviewId.value),
        message: note.value,
      }

      if (interview.value === null) {
        const response = await api.interview.store(props.position.id, props.positionCandidate.id, {
          ...data,
          name: name.value,
          actionId: actionId.value === null ? null : Number(actionId.value),
        })

        setInterview(response._data!.data.interview)
        versions.value = response._data!.data.interview.currentVersion ? [response._data!.data.interview.currentVersion] : []
      }
      else {
        await storeVersion(interview.value.id, { ...data, versionId: null })
      }
    }
    finally {
      isGenerating.value = false
    }

    isGenerateFormRequested.value = false
    note.value = null
    await selectNewestVersion()
  },
}

const reviseHandler: FormHandler = {
  async onSubmit(): Promise<void> {
    isGenerating.value = true

    try {
      await storeVersion(interview.value!.id, {
        interviewType: null,
        duration: null,
        baseInterviewId: null,
        message: message.value,
        versionId: versions.value[selectedIndex.value]!.id,
      })
    }
    finally {
      isGenerating.value = false
    }

    message.value = null
    await selectNewestVersion()
  },
}

async function storeVersion(interviewId: number, data: Parameters<typeof api.interview.storeVersion>[3]): Promise<void> {
  const response = await api.interview.storeVersion(props.position.id, props.positionCandidate.id, interviewId, data)

  versions.value = [...versions.value, response._data!.data.interviewVersion]
}

async function accept(version: InterviewVersion): Promise<void> {
  const currentInterview = interview.value!

  isLoading.value = true

  const result = await handle(() => api.interview.update(props.position.id, props.positionCandidate.id, currentInterview.id, {
    name: currentInterview.name,
    actionId: currentInterview.actionId,
    versionId: version.id,
  }).then(response => response._data!.data.interview))

  isLoading.value = false

  if (result.success) {
    setInterview(result.result)
    void toaster.success({ title: 'toast.interview.versionAccepted' })
  }
}

function setInterview(newInterview: InterviewShow): void {
  interview.value = newInterview
  emit('saved', newInterview)
}

function preselectBase(): void {
  baseInterviewId.value = bases.value.find(base => base.interviewType.value === interviewType.value)?.id ?? null
}

async function load(existingInterview: Interview | null): Promise<void> {
  isLoading.value = true

  const [typesResult, basesResult, versionsResult] = await Promise.all([
    handle(async () => await createClassifierOptionLoader(CLASSIFIER_TYPE.INTERVIEW_TYPE)()),
    handle(() => api.interview.bases(props.position.id, props.positionCandidate.id).then(response => response._data!.data.interviews)),
    existingInterview
      ? handle(() => api.interview.versions(props.position.id, props.positionCandidate.id, existingInterview.id).then(response => response._data!.data.interviewVersions))
      : Promise.resolve(null),
  ])

  isLoading.value = false

  interviewTypeOptions.value = typesResult.success ? typesResult.result : []
  bases.value = basesResult.success ? basesResult.result : []
  versions.value = versionsResult?.success ? versionsResult.result : []

  preselectBase()

  await nextTick()

  const currentIndex = versions.value.findIndex(version => version.id === existingInterview?.currentVersionId)
  selectedIndex.value = currentIndex === -1 ? Math.max(versions.value.length - 1, 0) : currentIndex
}

async function selectNewestVersion(): Promise<void> {
  await nextTick()

  selectedIndex.value = Math.max(versions.value.length - 1, 0)
}

function open(existingInterview: Interview | null = null, action: PositionCandidateAction | null = null): void {
  interview.value = existingInterview
  versions.value = []
  isGenerateFormRequested.value = false
  name.value = null
  interviewType.value = existingInterview?.interviewType.value ?? action?.interviewType?.value ?? null
  duration.value = existingInterview?.duration ?? interviewConfig.defaultDuration
  actionId.value = action?.id ?? null
  baseInterviewId.value = null
  note.value = null
  message.value = null
  opened.value = true

  void load(existingInterview)
}

function close(): void {
  opened.value = false
}

defineExpose<InterviewGenerateModalExpose>({
  open,
  close,
})
</script>
