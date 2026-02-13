<template>
  <ul
    v-if="matches.length > 0"
    class="space-y-0.5 text-xs text-gray-500"
  >
    <li
      v-for="(match, index) in matches"
      :key="index"
    >
      <span class="mr-1 font-medium text-gray-700">{{ $t('page.search.matchedIn', { field: $t(`page.search.fields.${match.field}`) }) }}</span>
      <SearchHighlight
        :text="match.text"
        :query="query"
      />
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { SearchMatch } from '~/repositories/resources'

defineProps<{
  matches: SearchMatch[]
  query: string
}>()
</script>
