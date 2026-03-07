<template>
  <div class="space-y-2">
    <h3 class="text-sm font-medium text-gray-900">
      {{ $t('modal.interview.generate.history') }}
    </h3>

    <ol class="space-y-1">
      <li
        v-for="(version, versionIndex) in versions"
        :key="version.id"
      >
        <button
          type="button"
          :class="[
            'w-full rounded-md px-3 py-2 text-left text-sm ring-1 ring-inset disabled:cursor-not-allowed',
            versionIndex === index ? 'bg-primary-50 ring-primary-300' : 'bg-white ring-gray-200 hover:bg-gray-50',
          ]"
          :disabled="disabled"
          @click="index = versionIndex"
        >
          <span class="flex items-center justify-between gap-2 font-medium text-gray-900">
            {{ $t('modal.interview.generate.version', { number: versionIndex + 1 }) }}
            <CommonBadge
              v-if="version.id === currentVersionId"
              :label="$t('modal.interview.generate.current')"
              variant="success"
            />
          </span>
          <span class="block text-gray-500 line-clamp-2 break-words">
            {{ getInterviewVersionLabel(version, t) }}
          </span>
          <span
            v-if="version.user"
            class="block text-xs text-gray-400"
          >
            {{ version.user.fullName }}
          </span>
        </button>
      </li>
    </ol>
  </div>
</template>

<script setup lang="ts">
import type { InterviewVersion } from '~/repositories/resources'
import { getInterviewVersionLabel } from '~/functions/interview'

defineProps<{
  versions: InterviewVersion[]
  currentVersionId: number | null
  disabled: boolean
}>()

const { t } = useI18n()

const index = defineModel<number>('index', { required: true })
</script>
