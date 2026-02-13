<template>
  <div class="space-y-1">
    <div class="flex flex-wrap items-center gap-2">
      <p class="text-sm font-semibold text-gray-900">
        <SearchHighlight
          :text="hit.title"
          :query="query"
        />
      </p>
      <AdvertisementState :advertisement="hit" />
    </div>

    <p class="flex flex-wrap gap-x-3 text-xs text-gray-500">
      <SearchHighlight
        :text="hit.position.name"
        :query="query"
      />
      <AdvertisementValidityRange :validity="hit" />
    </p>

    <SearchMatches
      :matches="hit.matches"
      :query="query"
    />
  </div>
</template>

<script setup lang="ts">
import type { AdvertisementSearchHit } from '~/repositories/resources'

defineProps<{
  hit: AdvertisementSearchHit
  query: string
}>()
</script>
