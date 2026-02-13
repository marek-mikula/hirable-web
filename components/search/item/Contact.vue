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
          v-if="hit.companyName"
          :text="hit.companyName"
          :query="query"
        />
      </p>

      <SearchMatches
        :matches="hit.matches"
        :query="query"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CompanyContactSearchHit } from '~/repositories/resources'

defineProps<{
  hit: CompanyContactSearchHit
  query: string
}>()
</script>
