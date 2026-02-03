<template>
  <CommonModal
    :open="opened"
    :title="$t('modal.advertisement.generate.title')"
    :title-icon="SparklesIcon"
    width="full"
    dialog-class="h-[calc(100dvh-2rem)] flex flex-col"
    @close="close"
  >
    <template #content>
      <div class="flex-1 min-h-0 flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
        <AdvertisementGeneratePreview
          v-model:index="selectedIndex"
          class="lg:flex-1 lg:min-w-0 lg:overflow-hidden"
          :versions="displayedVersions"
          :loading="isLoading || isGenerating"
          @accept="accept"
        />

        <div class="shrink-0 lg:w-96 border-t lg:border-t-0 lg:border-l border-gray-200 bg-white lg:overflow-y-auto">
          <CommonForm
            v-if="isGenerateFormShown"
            id="advertisement-generate-form"
            v-slot="{ isLoading: isSubmitting, firstError }"
            :handler="generateHandler"
            class="p-4 space-y-3"
          >
            <FormSelect
              v-model="tone"
              name="tone"
              :label="$t('model.advertisement.tone')"
              :help="{ content: toneHelp, html: true, placement: 'left' }"
              :hint="tone ? $t(`model.advertisement.toneDescriptions.${tone}`) : undefined"
              :error="firstError('tone')"
              :options="toneOptions"
              hide-search
              disable-empty
              required
            />

            <FormSelect
              v-model="length"
              name="length"
              :label="$t('model.advertisement.length')"
              :hint="length ? $t(`model.advertisement.lengthDescriptions.${length}`) : undefined"
              :error="firstError('length')"
              :options="lengthOptions"
              hide-search
              disable-empty
              required
            />

            <FormTextarea
              v-model="note"
              name="message"
              height="h-40"
              :label="$t('model.advertisement.note')"
              :placeholder="$t('modal.advertisement.generate.notePlaceholder')"
              :error="firstError('message')"
              :maxlength="advertisementConfig.generate.maxMessageLength"
            />

            <div class="flex items-center gap-2">
              <CommonButton
                v-if="displayedVersions.length > 0"
                variant="secondary"
                :label="$t('common.action.back')"
                :disabled="isSubmitting"
                @click="isGenerateFormRequested = false"
              />
              <CommonButton
                type="submit"
                class="flex-1"
                :icon="SparklesIcon"
                :label="$t('modal.advertisement.generate.generate')"
                :loading="isSubmitting"
                :disabled="isLoading"
              />
            </div>
          </CommonForm>

          <div
            v-else
            class="p-4 space-y-4"
          >
            <AdvertisementGenerateHistory
              v-model:index="selectedIndex"
              :versions="displayedVersions"
              :disabled="isGenerating"
            />

            <CommonForm
              id="advertisement-revise-form"
              v-slot="{ isLoading: isSubmitting, firstError }"
              :handler="reviseHandler"
              class="space-y-3"
            >
              <FormTextarea
                v-model="message"
                name="message"
                height="h-32"
                :label="$t('model.advertisement.message')"
                :placeholder="$t('modal.advertisement.generate.messagePlaceholder')"
                :hint="$t('modal.advertisement.generate.messageHint', { number: selectedIndex + 1 })"
                :error="firstError('message')"
                :maxlength="advertisementConfig.generate.maxMessageLength"
                required
              />

              <CommonButton
                type="submit"
                class="w-full"
                :icon="PaperAirplaneIcon"
                :label="$t('modal.advertisement.generate.revise')"
                :loading="isSubmitting"
              />
            </CommonForm>

            <CommonButton
              variant="secondary"
              class="w-full"
              :icon="SparklesIcon"
              :label="$t('modal.advertisement.generate.newGeneration')"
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
import _ from 'lodash'
import { PaperAirplaneIcon, SparklesIcon } from '@heroicons/vue/24/outline'
import type { FormHandler } from '~/types/components/common/form.types'
import type { GeneratedAdvertisement } from '~/repositories/resources'
import type { SelectOption } from '~/types/common'
import type { SelectValue } from '~/types/components/form/select.types'
import type { AdvertisementGenerateModalExpose, GenerateModalVersion } from '~/types/components/advertisement/generateModal.types'
import { ADVERTISEMENT_LENGTH, ADVERTISEMENT_TONE, ADVERTISEMENT_VERSION_SOURCE } from '~/types/enums'
import { isEnumValue } from '~/functions/common'
import { isSameAdvertisementText, toGenerateModalVersion } from '~/functions/advertisement'
import { advertisementConfig } from '~/config/advertisement'

const props = withDefaults(defineProps<{
  positionId: number
  advertisementId?: number | null
}>(), {
  advertisementId: null,
})

const emit = defineEmits<{
  (e: 'accept', advertisement: GeneratedAdvertisement): void
}>()

const versions = defineModel<GenerateModalVersion[]>('versions', { default: () => [] })

const api = useApi()
const { t } = useI18n()

const opened = ref<boolean>(false)
const isLoading = ref<boolean>(false)
const isGenerating = ref<boolean>(false)
const isGenerateFormRequested = ref<boolean>(false)
const current = ref<GenerateModalVersion | null>(null)
const selectedIndex = ref<number>(0)
const tone = ref<SelectValue>(ADVERTISEMENT_TONE.FORMAL)
const length = ref<SelectValue>(ADVERTISEMENT_LENGTH.STANDARD)
const note = ref<string | null>(null)
const message = ref<string | null>(null)

const displayedVersions = computed<GenerateModalVersion[]>(() => {
  const currentVersion = current.value

  if (currentVersion === null || versions.value.some(version => isSameAdvertisementText(version, currentVersion))) {
    return versions.value
  }

  return [currentVersion, ...versions.value]
})

const isGenerateFormShown = computed<boolean>(() => isGenerateFormRequested.value || displayedVersions.value.length === 0)

const toneOptions = computed<SelectOption[]>(() => Object.values(ADVERTISEMENT_TONE).map(value => ({
  value,
  label: `model.advertisement.tones.${value}`,
  translate: true,
})))

const lengthOptions = computed<SelectOption[]>(() => Object.values(ADVERTISEMENT_LENGTH).map(value => ({
  value,
  label: `model.advertisement.lengths.${value}`,
  translate: true,
})))

const toneHelp = computed<string>(() => Object.values(ADVERTISEMENT_TONE)
  .map(value => `<strong>${_.escape(t(`model.advertisement.tones.${value}`))}</strong> – ${_.escape(t(`model.advertisement.toneDescriptions.${value}`))}`)
  .join('<br>'))

const generateHandler: FormHandler = {
  async onSubmit(): Promise<void> {
    await generate({
      tone: isEnumValue(ADVERTISEMENT_TONE, tone.value) ? tone.value : null,
      length: isEnumValue(ADVERTISEMENT_LENGTH, length.value) ? length.value : null,
      message: note.value,
    }, null)

    isGenerateFormRequested.value = false
    note.value = null
  },
}

const reviseHandler: FormHandler = {
  async onSubmit(): Promise<void> {
    const baseVersion = displayedVersions.value[selectedIndex.value]!

    await generate({
      tone: baseVersion.tone,
      length: baseVersion.length,
      message: message.value,
    }, baseVersion)

    message.value = null
  },
}

async function generate(style: Pick<GenerateModalVersion, 'tone' | 'length' | 'message'>, baseVersion: GenerateModalVersion | null): Promise<void> {
  isGenerating.value = true

  try {
    const version = props.advertisementId === null
      ? await generateUnsaved(style, baseVersion)
      : await generateStored(props.advertisementId, style, baseVersion)

    if (version.id === null || !versions.value.some(item => item.id === version.id)) {
      versions.value = [...versions.value, version]
    }

    await selectNewestVersion()
  }
  finally {
    isGenerating.value = false
  }
}

async function generateUnsaved(style: Pick<GenerateModalVersion, 'tone' | 'length' | 'message'>, baseVersion: GenerateModalVersion | null): Promise<GenerateModalVersion> {
  const response = await api.advertisement.generate(props.positionId, {
    ...style,
    advertisement: baseVersion ? { title: baseVersion.title, content: baseVersion.content } : null,
  })

  return {
    ...response._data!.data.advertisement,
    ...style,
    id: null,
    source: baseVersion ? ADVERTISEMENT_VERSION_SOURCE.REVISED : ADVERTISEMENT_VERSION_SOURCE.GENERATED,
    user: null,
  }
}

async function generateStored(advertisementId: number, style: Pick<GenerateModalVersion, 'tone' | 'length' | 'message'>, baseVersion: GenerateModalVersion | null): Promise<GenerateModalVersion> {
  const isStoredBase = baseVersion !== null && baseVersion.id !== null

  const response = await api.advertisement.storeVersion(props.positionId, advertisementId, {
    ...style,
    versionId: isStoredBase ? baseVersion.id : null,
    advertisement: baseVersion !== null && !isStoredBase ? { title: baseVersion.title, content: baseVersion.content } : null,
  })

  return toGenerateModalVersion(response._data!.data.advertisementVersion)
}

async function loadVersions(advertisementId: number): Promise<void> {
  isLoading.value = true

  const result = await handle(() => api.advertisement.versions(props.positionId, advertisementId).then(response => response._data!.data.advertisementVersions))

  isLoading.value = false

  if (result.success) {
    versions.value = result.result.map(toGenerateModalVersion)
  }
}

function accept(version: GenerateModalVersion): void {
  emit('accept', { title: version.title, content: version.content })
  close()
}

async function open(currentAdvertisement: GeneratedAdvertisement | null): Promise<void> {
  current.value = currentAdvertisement
    ? { ...currentAdvertisement, id: null, source: 'current', tone: null, length: null, message: null, user: null }
    : null
  isGenerateFormRequested.value = false
  message.value = null
  opened.value = true

  if (props.advertisementId !== null) {
    await loadVersions(props.advertisementId)
  }

  await selectNewestVersion()
}

async function selectNewestVersion(): Promise<void> {
  await nextTick()

  selectedIndex.value = Math.max(displayedVersions.value.length - 1, 0)
}

function close(): void {
  opened.value = false
}

defineExpose<AdvertisementGenerateModalExpose>({
  open: currentAdvertisement => void open(currentAdvertisement),
  close,
})
</script>
