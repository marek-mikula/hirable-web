<template>
  <div class="space-y-3">
    <div
      v-for="(item, index) in positionCandidate.score"
      :key="index"
      class="space-y-2"
    >
      <FormLabel :label="$t(`model.positionCandidate.scoreCategories.${item.category}`)" />
      <CommonScale
        :max="100"
        :value="item.score"
      />
      <p
        v-if="!excludeComment"
        class="border border-gray-200 rounded-md p-2 text-sm bg-gray-50"
      >
        <span class="font-medium">
          {{ $t('component.candidate.score.comment') }}:
        </span>
        {{ ' ' }}
        <span class="text-gray-400">
          {{ item.comment }}
        </span>
      </p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { PositionCandidate } from '~/repositories/resources'

defineProps<{
  positionCandidate: PositionCandidate
  excludeComment?: boolean
}>()
</script>
