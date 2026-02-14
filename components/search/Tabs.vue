<template>
  <nav class="flex space-x-2 overflow-x-auto scrollbar-hidden">
    <template
      v-for="item in tabs"
      :key="item.tab"
    >
      <NuxtLink
        v-if="item.count > 0"
        :to="{ path: '/search', query: { q: query, tab: item.tab } }"
        replace
        :class="['inline-flex shrink-0 items-center gap-x-2 rounded-md py-1.5 px-3 text-sm font-medium ring-1 ring-inset transition', activeTab === item.tab ? 'bg-primary-50 text-primary-600 ring-primary-200' : 'bg-white text-gray-600 ring-gray-300 hover:text-primary-600']"
      >
        <component
          :is="item.icon"
          class="size-5"
        />
        <span>{{ $t(`page.search.tabs.${item.tab}`) }}</span>
        <span class="font-semibold text-primary-600">{{ formatCount(item.count) }}</span>
      </NuxtLink>
      <span
        v-else
        class="inline-flex shrink-0 items-center gap-x-2 rounded-md py-1.5 px-3 text-sm font-medium ring-1 ring-gray-200 ring-inset bg-gray-50 text-gray-400 cursor-default"
      >
        <component
          :is="item.icon"
          class="size-5"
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
