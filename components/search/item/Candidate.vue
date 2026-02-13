<template>
  <div class="flex items-start gap-3">
    <UserAvatar
      :full-name="hit.fullName"
      size-class="size-9 shrink-0"
      text-class="text-sm"
    />

    <div class="min-w-0 flex-1 space-y-1">
      <p class="text-sm font-semibold text-gray-900">
        <SearchHighlight
          :text="hit.fullName"
          :query="query"
        />
      </p>

      <p class="flex flex-wrap gap-x-3 text-xs text-gray-500">
        <SearchHighlight
          :text="hit.email"
          :query="query"
        />
        <SearchHighlight
          :text="hit.phone"
          :query="query"
        />
      </p>

      <div
        v-if="hit.tags.length > 0"
        class="flex flex-wrap gap-1"
      >
        <CommonBadge
          v-for="tag in hit.tags"
          :key="tag"
          variant="secondary"
          :label="tag"
        />
      </div>

      <p
        v-if="hit.positions.length > 0"
        class="text-xs text-gray-500"
      >
        {{ $t('page.search.candidatePositions', { positions: hit.positions.map(position => position.name).join(', ') }) }}
      </p>

      <SearchMatches
        :matches="hit.matches"
        :query="query"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CandidateSearchHit } from '~/repositories/resources'

defineProps<{
  hit: CandidateSearchHit
  query: string
}>()
</script>
