<template>
  <div class="space-y-1">
    <div class="flex flex-wrap items-center gap-2">
      <p class="text-sm font-semibold text-gray-900">
        <SearchHighlight
          :text="hit.name"
          :query="query"
        />
      </p>
      <PositionState :state="hit.state" />
    </div>

    <p class="flex flex-wrap gap-x-3 text-xs text-gray-500">
      <span v-if="hit.department">{{ hit.department }}</span>
      <span>{{ $t('page.search.positionOwner', { owner: hit.owner.fullName }) }}</span>
      <span>{{ $t('page.search.positionCandidatesCount', { count: hit.positionCandidatesCount }) }}</span>
    </p>

    <SearchMatches
      :matches="hit.matches"
      :query="query"
    />
  </div>
</template>

<script setup lang="ts">
import type { PositionSearchHit } from '~/repositories/resources'

defineProps<{
  hit: PositionSearchHit
  query: string
}>()
</script>
