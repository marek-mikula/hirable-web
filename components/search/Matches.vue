<template>
  <div
    v-if="matches.length > 0"
    class="space-y-1"
  >
    <div
      v-for="(match, index) in visibleMatches"
      :key="index"
      class="flex items-start gap-2 rounded-control bg-raised px-2 py-1.5 text-xs"
    >
      <span class="shrink-0 rounded-full bg-surface px-2 py-0.5 font-medium text-muted">
        {{ $t(`page.search.fields.${match.field}`) }}
      </span>
      <p class="min-w-0 py-0.5 text-muted line-clamp-2 break-words">
        <SearchHighlight
          :text="match.text"
          :query="query"
        />
      </p>
    </div>
    <p
      v-if="hiddenCount > 0"
      class="px-2 text-xs font-medium text-subtle"
    >
      {{ $t('page.search.moreMatches', { count: hiddenCount }) }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { searchConfig } from '~/config/search'
import type { SearchMatch } from '~/repositories/resources'

const props = defineProps<{
  matches: SearchMatch[]
  query: string
}>()

const visibleMatches = computed<SearchMatch[]>(() => props.matches.slice(0, searchConfig.maxVisibleMatches))

const hiddenCount = computed<number>(() => props.matches.length - visibleMatches.value.length)
</script>
