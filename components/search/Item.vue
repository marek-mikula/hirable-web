<template>
  <NuxtLink
    :to="to"
    class="group flex gap-3 rounded-card border border-line bg-surface p-3 transition hover:border-field lg:gap-4 lg:p-4"
  >
    <div class="shrink-0">
      <slot name="media" />
    </div>

    <div class="min-w-0 flex-1 space-y-2">
      <div class="space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <h3 class="text-sm font-semibold text-content group-hover:text-accent">
            <SearchHighlight
              :text="title"
              :query="query"
            />
          </h3>
          <slot name="badges" />
        </div>

        <div
          v-if="$slots.meta"
          class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted"
        >
          <slot name="meta" />
        </div>
      </div>

      <slot />

      <SearchMatches
        :matches="matches"
        :query="query"
      />
    </div>

    <ChevronRightIcon class="size-5 shrink-0 self-center text-subtle transition group-hover:translate-x-0.5 group-hover:text-accent" />
  </NuxtLink>
</template>

<script setup lang="ts">
import { ChevronRightIcon } from '@heroicons/vue/24/outline'
import type { SearchMatch } from '~/repositories/resources'

withDefaults(defineProps<{
  to: string
  title: string
  query: string
  matches?: SearchMatch[]
}>(), {
  matches: () => [],
})
</script>
