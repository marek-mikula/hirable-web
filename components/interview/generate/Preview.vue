<template>
  <div class="h-full flex flex-col">
    <div
      v-if="version"
      class="px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-gray-50"
    >
      <div class="flex items-center gap-1">
        <CommonButton
          v-tooltip="$t('modal.interview.generate.previousVersion')"
          variant="secondary"
          :size="1"
          :icon="ChevronLeftIcon"
          :disabled="loading || index === 0"
          @click="index--"
        />
        <span class="px-1 text-sm font-medium text-gray-700">
          {{ $t('modal.interview.generate.versionOf', { number: index + 1, total: versions.length }) }}
        </span>
        <CommonButton
          v-tooltip="$t('modal.interview.generate.nextVersion')"
          variant="secondary"
          :size="1"
          :icon="ChevronRightIcon"
          :disabled="loading || index === versions.length - 1"
          @click="index++"
        />
      </div>

      <CommonBadge
        v-if="version.id === currentVersionId"
        :label="$t('modal.interview.generate.current')"
        variant="success"
      />
      <CommonButton
        v-else-if="!locked"
        variant="primary"
        :size="2"
        :icon="CheckIcon"
        :label="$t('modal.interview.generate.accept')"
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
        {{ $t('modal.interview.generate.generating') }}
      </div>

      <div
        v-else-if="version"
        class="mx-auto max-w-4xl space-y-4"
      >
        <CommonAlert
          v-if="isSharedCoreChanged && !locked"
          variant="warning"
          :title="$t('modal.interview.generate.sharedCoreChanged')"
          static
        />

        <InterviewStructure
          :structure="version.structure"
          :requirements="requirements"
        />
      </div>

      <div
        v-else
        class="h-full min-h-48 flex flex-col items-center justify-center gap-3 text-center text-sm text-gray-500"
      >
        <SparklesIcon class="size-10 text-gray-300" />
        <p class="max-w-sm">
          {{ $t('modal.interview.generate.empty') }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon, SparklesIcon } from '@heroicons/vue/24/outline'
import type { InterviewBase, InterviewVersion, PositionRequirement } from '~/repositories/resources'
import { changesSharedCore } from '~/functions/interview'

const props = defineProps<{
  versions: InterviewVersion[]
  currentVersionId: number | null
  bases: InterviewBase[]
  requirements: PositionRequirement[]
  locked: boolean
  loading: boolean
}>()

const emit = defineEmits<{
  (e: 'accept', version: InterviewVersion): void
}>()

const index = defineModel<number>('index', { required: true })

const version = computed<InterviewVersion | null>(() => props.versions[index.value] ?? null)

const isSharedCoreChanged = computed<boolean>(() => {
  const currentVersion = props.versions.find(item => item.id === props.currentVersionId) ?? null

  return version.value !== null && changesSharedCore(version.value, currentVersion, props.bases)
})
</script>
