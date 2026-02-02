<template>
  <div class="h-full flex flex-col">
    <div
      v-if="version"
      class="px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-gray-50"
    >
      <div class="flex items-center gap-1">
        <CommonButton
          v-tooltip="$t('modal.advertisement.generate.previousVersion')"
          variant="secondary"
          :size="1"
          :icon="ChevronLeftIcon"
          :disabled="loading || index === 0"
          @click="index--"
        />
        <span class="px-1 text-sm font-medium text-gray-700">
          {{ $t('modal.advertisement.generate.versionOf', { number: index + 1, total: versions.length }) }}
        </span>
        <CommonButton
          v-tooltip="$t('modal.advertisement.generate.nextVersion')"
          variant="secondary"
          :size="1"
          :icon="ChevronRightIcon"
          :disabled="loading || index === versions.length - 1"
          @click="index++"
        />
      </div>

      <CommonButton
        variant="primary"
        :size="2"
        :icon="CheckIcon"
        :label="$t('modal.advertisement.generate.accept')"
        :disabled="loading"
        @click="emit('accept', version)"
      />
    </div>

    <div class="flex-1 min-h-0 overflow-y-auto p-4">
      <div
        v-if="loading"
        class="h-full min-h-48 flex flex-col items-center justify-center gap-3 text-sm text-gray-500"
      >
        <CommonSpinner
          variant="primary"
          size="size-8"
        />
        {{ $t('modal.advertisement.generate.generating') }}
      </div>

      <div
        v-else-if="version"
        class="mx-auto max-w-3xl space-y-3"
      >
        <h2 class="text-xl font-semibold text-gray-900">
          {{ version.title ?? $t('modal.advertisement.generate.noTitle') }}
        </h2>
        <CommonRichText :html="version.content" />
      </div>

      <div
        v-else
        class="h-full min-h-48 flex flex-col items-center justify-center gap-3 text-center text-sm text-gray-500"
      >
        <SparklesIcon class="size-10 text-gray-300" />
        <p class="max-w-sm">
          {{ $t('modal.advertisement.generate.empty') }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon, SparklesIcon } from '@heroicons/vue/24/outline'
import type { AdvertisementVersion } from '~/types/components/advertisement/generateModal.types'

const props = defineProps<{
  versions: AdvertisementVersion[]
  loading: boolean
}>()

const emit = defineEmits<{
  (e: 'accept', version: AdvertisementVersion): void
}>()

const index = defineModel<number>('index', { required: true })

const version = computed<AdvertisementVersion | null>(() => props.versions[index.value] ?? null)
</script>
