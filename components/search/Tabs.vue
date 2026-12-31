<template>
  <nav class="flex w-fit max-w-full gap-1 overflow-x-auto rounded-control border border-line bg-canvas p-1 scrollbar-hidden">
    <template
      v-for="item in tabs"
      :key="item.tab"
    >
      <NuxtLink
        v-if="item.count > 0"
        :to="{ path: '/search', query: { q: query, tab: item.tab } }"
        replace
        :class="['inline-flex min-h-11 shrink-0 items-center gap-1.75 rounded-item px-3.5 py-1.75 text-sm font-medium transition lg:min-h-0', activeTab === item.tab ? 'bg-raised text-content' : 'text-muted hover:text-content']"
      >
        <component
          :is="item.icon"
          class="size-4"
        />
        <span>{{ $t(`page.search.tabs.${item.tab}`) }}</span>
        <span class="font-semibold text-accent">{{ formatCount(item.count) }}</span>
      </NuxtLink>
      <span
        v-else
        class="inline-flex min-h-11 shrink-0 items-center gap-1.75 rounded-item px-3.5 py-1.75 text-sm font-medium cursor-default text-subtle lg:min-h-0"
      >
        <component
          :is="item.icon"
          class="size-4"
        />
        <span>{{ $t(`page.search.tabs.${item.tab}`) }}</span>
        <span class="font-semibold">0</span>
      </span>
    </template>
  </nav>
</template>

<script setup lang="ts">
import {
  BriefcaseIcon,
  IdentificationIcon,
  MegaphoneIcon,
  UserGroupIcon,
  UsersIcon,
} from '@heroicons/vue/24/outline'
import { getEnumValues } from '~/functions/common'
import { searchConfig } from '~/config/search'
import { SEARCH_TAB } from '~/types/enums'
import type { AnyComponent } from '~/types/common'

const props = defineProps<{
  query: string
  counts: Partial<Record<SEARCH_TAB, number>>
  activeTab: SEARCH_TAB
}>()

const icons: Record<SEARCH_TAB, AnyComponent> = {
  [SEARCH_TAB.CANDIDATES]: UsersIcon,
  [SEARCH_TAB.POSITIONS]: BriefcaseIcon,
  [SEARCH_TAB.ADVERTISEMENTS]: MegaphoneIcon,
  [SEARCH_TAB.USERS]: UserGroupIcon,
  [SEARCH_TAB.CONTACTS]: IdentificationIcon,
}

const tabs = computed(() => getEnumValues(SEARCH_TAB)
  .filter(tab => props.counts[tab] !== undefined)
  .map(tab => ({
    tab,
    icon: icons[tab],
    count: props.counts[tab]!,
  })))

function formatCount(count: number): string {
  return count > searchConfig.maxDisplayedCount ? `${searchConfig.maxDisplayedCount}+` : count.toString()
}
</script>
