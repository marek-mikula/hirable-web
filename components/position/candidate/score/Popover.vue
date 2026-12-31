<template>
  <CommonPopover tag="span">
    <template #default>
      <PositionCandidateScoreBadge
        :position-candidate="positionCandidate"
        hide-tooltip
      />
    </template>

    <template #popover>
      <div class="floating-panel max-w-md flex-auto overflow-hidden">
        <div class="divide-y divide-strong">
          <div class="p-3.5 text-sm text-content font-semibold flex items-center space-x-2 ">
            <span class="flex-1 min-w-0">
              {{ $t('model.positionCandidate.score') }}
            </span>
            <SparklesIcon class="shrink-0 size-4.5" />
          </div>
          <PositionCandidateScoreInfo
            :position-candidate="positionCandidate"
            class="p-3.5"
            compact
          />
          <div class="p-3.5 text-sm text-muted flex">
            <InformationCircleIcon class="shrink-0 size-4.5 mr-1" />
            {{ $t('component.candidate.score.info') }}
          </div>
        </div>
      </div>
    </template>
  </CommonPopover>
</template>

<script lang="ts" setup>
import type { PositionCandidate } from '~/repositories/resources'
import { InformationCircleIcon, SparklesIcon } from '@heroicons/vue/24/outline'

defineProps<{
  positionCandidate: PositionCandidate
}>()
</script>
