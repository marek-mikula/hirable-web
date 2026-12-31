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
  BriefcaseIcon,
  InformationCircleIcon,
  HandThumbUpIcon,
} from '@heroicons/vue/24/outline'
import type { CandidateShow } from '~/repositories/resources'
import { CANDIDATE_DETAIL_TAB } from '~/types/enums'

const props = defineProps<{
  candidate: CandidateShow
  tab: CANDIDATE_DETAIL_TAB
}>()

const tabs = computed(() => [
  {
    tab: CANDIDATE_DETAIL_TAB.DETAIL,
    icon: InformationCircleIcon,
    label: 'page.candidate.detail.tabs.detail',
    route: `/candidates/${props.candidate.id}`,
    count: null,
  },
  {
    tab: CANDIDATE_DETAIL_TAB.POSITIONS,
    icon: BriefcaseIcon,
    label: 'page.candidate.detail.tabs.positions',
    route: `/candidates/${props.candidate.id}/positions`,
    count: props.candidate.positionCandidatesCount,
  },
  {
    tab: CANDIDATE_DETAIL_TAB.EVALUATION,
    icon: HandThumbUpIcon,
    label: 'page.candidate.detail.tabs.evaluation',
    route: `/candidates/${props.candidate.id}/evaluation`,
    count: props.candidate.evaluationsCount,
  },
])
</script>
