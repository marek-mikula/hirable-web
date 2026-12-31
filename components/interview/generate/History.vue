<template>
  <div class="space-y-2">
    <h3 class="text-sm font-medium text-content">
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
            'w-full rounded-control px-3 py-2 border text-left text-sm disabled:cursor-not-allowed',
            versionIndex === index ? 'border-accent bg-accent-surface' : 'border-strong bg-surface hover:bg-raised',
          ]"
          :disabled="disabled"
          @click="index = versionIndex"
        >
          <span class="flex items-center justify-between gap-2 font-medium text-content">
            {{ $t('modal.interview.generate.version', { number: versionIndex + 1 }) }}
            <CommonBadge
              v-if="version.id === currentVersionId"
              :label="$t('modal.interview.generate.current')"
              variant="success"
            />
          </span>
          <span class="block text-muted line-clamp-2 break-words">
            {{ getInterviewVersionLabel(version, t) }}
          </span>
          <span
            v-if="version.user"
            class="block text-xs text-subtle"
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
