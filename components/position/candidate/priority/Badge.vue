<template>
  <span
    v-tooltip="label"
    class="inline-flex h-6 items-center gap-0.5 px-1 text-xs font-bold text-warning"
    role="img"
    :aria-label="label"
  >
    <FireIcon class="size-3.5" />
    {{ positionCandidatePriorityMarks[priority] }}
  </span>
</template>

<script setup lang="ts">
import { FireIcon } from '@heroicons/vue/24/outline'
import type { POSITION_CANDIDATE_PRIORITY } from '~/types/enums'
import { positionCandidatePriorityMarks } from '~/config/icons'

const props = defineProps<{
  priority: POSITION_CANDIDATE_PRIORITY
}>()

const { t } = useI18n()

const label = computed<string>(() => `${t('model.positionCandidate.priority')}: ${t(`model.positionCandidate.priorities.${props.priority}`)}`)
</script>
