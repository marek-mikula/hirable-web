<template>
  <nav class="flex w-fit max-w-full gap-1 overflow-x-auto rounded-control border border-line bg-canvas p-1 scrollbar-hidden">
    <NuxtLink
      v-for="item in tabs"
      :key="item.tab"
      :to="item.route"
      :class="['inline-flex min-h-11 shrink-0 items-center gap-1.75 rounded-item px-3.5 py-1.75 text-sm font-medium lg:min-h-0', tab === item.tab ? 'bg-raised text-content' : 'text-muted hover:text-content']"
    >
      <component
        :is="item.icon"
        class="size-4"
      />
      <span>{{ $t(item.label) }}</span>
      <span
        v-if="item.count !== null"
        class="font-semibold text-accent"
      >
        {{ item.count }}
      </span>
    </NuxtLink>
  </nav>
</template>

<script lang="ts" setup>
import {
  MegaphoneIcon,
  UsersIcon,
  InformationCircleIcon,
  ChartPieIcon,
} from '@heroicons/vue/24/outline'
import type { PositionShow } from '~/repositories/resources'
import { POSITION_DETAIL_TAB } from '~/types/enums'

const props = defineProps<{
  position: PositionShow
  tab: POSITION_DETAIL_TAB
}>()

const policy = usePolicy()

const tabs = computed(() => [
  {
    tab: POSITION_DETAIL_TAB.DETAIL,
    icon: InformationCircleIcon,
    label: 'page.position.detail.tabs.detail',
    route: `/positions/${props.position.id}`,
    count: null,
    visible: true,
  },
  {
    tab: POSITION_DETAIL_TAB.CANDIDATES,
    icon: UsersIcon,
    label: 'page.position.detail.tabs.candidates',
    route: `/positions/${props.position.id}/candidates`,
    count: props.position.positionCandidatesCount,
    visible: policy.positionCandidate.index(props.position),
  },
  {
    tab: POSITION_DETAIL_TAB.ADVERTISEMENTS,
    icon: MegaphoneIcon,
    label: 'page.position.detail.tabs.advertisements',
    route: `/positions/${props.position.id}/advertisements`,
    count: props.position.advertisementsCount,
    visible: true,
  },
  {
    tab: POSITION_DETAIL_TAB.STATISTICS,
    icon: ChartPieIcon,
    label: 'page.position.detail.tabs.statistics',
    route: `/positions/${props.position.id}/statistics`,
    count: null,
    visible: policy.position.statistics(props.position),
  },
].filter(item => item.visible))
</script>
