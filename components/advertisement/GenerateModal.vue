<template>
  <CommonModal
    :open="opened"
    :title="$t('modal.advertisement.generate.title')"
    :title-icon="SparklesIcon"
    width="full"
    dialog-class="h-[calc(100dvh-2rem)] flex flex-col"
    @close="requestClose"
    @hidden="clear"
  >
    <template #content>
      <div class="flex-1 min-h-0 flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
        <AdvertisementGeneratePreview
          v-model:index="selectedIndex"
          class="lg:flex-1 lg:min-w-0 lg:overflow-hidden"
          :versions="versions"
          :loading="isGenerating"
          @accept="accept"
        />

        <div class="shrink-0 lg:w-96 border-t lg:border-t-0 lg:border-l border-gray-200 bg-white lg:overflow-y-auto">
          <CommonForm
            v-if="versions.length === 0"
            id="advertisement-generate-form"
            v-slot="{ isLoading, firstError }"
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

            <CommonButton
              type="submit"
              class="w-full"
              :icon="SparklesIcon"
              :label="$t('modal.advertisement.generate.generate')"
              :loading="isLoading"
            />
          </CommonForm>

          <div
            v-else
            class="p-4 space-y-4"
          >
            <AdvertisementGenerateHistory
              v-model:index="selectedIndex"
              :versions="versions"
              :disabled="isGenerating"
            />

            <CommonForm
              id="advertisement-revise-form"
              v-slot="{ isLoading, firstError }"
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
                :loading="isLoading"
              />
            </CommonForm>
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
import type { GenerateData } from '~/repositories/advertisement/inputs'
import type { SelectOption } from '~/types/common'
import type { SelectValue } from '~/types/components/form/select.types'
import type { AdvertisementGenerateModalExpose, AdvertisementVersion, AdvertisementVersionSource } from '~/types/components/advertisement/generateModal.types'
import { ADVERTISEMENT_LENGTH, ADVERTISEMENT_TONE } from '~/types/enums'
import { isEnumValue } from '~/functions/common'
import { advertisementConfig } from '~/config/advertisement'

const props = defineProps<{
  positionId: number
}>()

const emit = defineEmits<{
  (e: 'accept', advertisement: GeneratedAdvertisement): void
}>()

const api = useApi()
const modalConfirm = useModalConfirm()
const { t } = useI18n()

const opened = ref<boolean>(false)
const isGenerating = ref<boolean>(false)
const session = ref<number>(0)
const versions = ref<AdvertisementVersion[]>([])
const selectedIndex = ref<number>(0)
const tone = ref<SelectValue>(ADVERTISEMENT_TONE.FORMAL)
const length = ref<SelectValue>(ADVERTISEMENT_LENGTH.STANDARD)
const note = ref<string | null>(null)
const message = ref<string | null>(null)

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

const hasProgress = computed<boolean>(() => isGenerating.value || versions.value.some(version => version.source !== 'current'))

const generateHandler: FormHandler = {
  async onSubmit(): Promise<void> {
    await generate('generated', {
      tone: isEnumValue(ADVERTISEMENT_TONE, tone.value) ? tone.value : null,
      length: isEnumValue(ADVERTISEMENT_LENGTH, length.value) ? length.value : null,
      message: note.value,
      advertisement: null,
    })
  },
}

const reviseHandler: FormHandler = {
  async onSubmit(): Promise<void> {
    const baseVersion = versions.value[selectedIndex.value]!

    await generate('revised', {
      tone: baseVersion.tone,
      length: baseVersion.length,
      message: message.value,
      advertisement: {
        title: baseVersion.title,
        content: baseVersion.content,
      },
    })

    message.value = null
  },
}

async function generate(source: AdvertisementVersionSource, data: GenerateData): Promise<void> {
  const currentSession = session.value

  isGenerating.value = true

  try {
    const response = await api.advertisement.generate(props.positionId, data)

    if (currentSession !== session.value) {
      return
    }

    versions.value.push({
      ...response._data!.data.advertisement,
      source,
      tone: data.tone,
      length: data.length,
      message: data.message,
    })

    selectedIndex.value = versions.value.length - 1
  }
  finally {
    if (currentSession === session.value) {
      isGenerating.value = false
    }
  }
}

function accept(version: AdvertisementVersion): void {
  emit('accept', { title: version.title, content: version.content })
  close()
}

async function requestClose(): Promise<void> {
  if (hasProgress.value) {
    const confirmed = await modalConfirm.showConfirmModalPromise({
      title: t('modal.advertisement.generateClose.title'),
      text: t('modal.advertisement.generateClose.text'),
      confirmButtonText: t('modal.advertisement.generateClose.confirm'),
      cancelButtonText: t('modal.advertisement.generateClose.cancel'),
    })

    if (!confirmed) {
      return
    }
  }

  close()
}

function open(current: GeneratedAdvertisement | null): void {
  clear()

  if (current) {
    versions.value = [{ ...current, source: 'current', tone: null, length: null, message: null }]
  }

  opened.value = true
}

function close(): void {
  session.value++
  opened.value = false
}

function clear(): void {
  isGenerating.value = false
  versions.value = []
  selectedIndex.value = 0
  tone.value = ADVERTISEMENT_TONE.FORMAL
  length.value = ADVERTISEMENT_LENGTH.STANDARD
  note.value = null
  message.value = null
}

defineExpose<AdvertisementGenerateModalExpose>({
  open,
  close,
})
</script>
