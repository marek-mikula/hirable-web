<template>
  <div class="flex flex-wrap items-center gap-1">
    <span
      v-for="item in visibleItems"
      :key="item"
      :class="['inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs ring-1 ring-inset', variant === 'primary' ? 'bg-primary-50 text-primary-700 ring-primary-100' : 'bg-gray-50 text-gray-600 ring-gray-200']"
    >
      <component
        :is="icon"
        v-if="icon"
        :class="['size-3.5 shrink-0', variant === 'primary' ? 'text-primary-400' : 'text-gray-400']"
      />
      <SearchHighlight
        :text="item"
        :query="query"
      />
    </span>
    <span
      v-if="hiddenCount > 0"
      class="px-1 text-xs font-medium text-gray-400"
    >
      {{ $t('page.search.more', { count: hiddenCount }) }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { searchConfig } from '~/config/search'
import type { AnyComponent } from '~/types/common'

const props = withDefaults(defineProps<{
  items: string[]
  query: string
  icon?: AnyComponent
  variant?: 'neutral' | 'primary'
}>(), {
  variant: 'neutral',
})

const visibleItems = computed<string[]>(() => props.items.slice(0, searchConfig.maxVisibleChips))

const hiddenCount = computed<number>(() => props.items.length - visibleItems.value.length)
</script>
