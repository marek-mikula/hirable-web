<template>
  <div class="overflow-hidden rounded-section border border-line bg-surface">
    <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
      <h2 class="text-section font-semibold text-content">
        {{ $t('model.candidateSource.title') }}
      </h2>
    </div>
    <ul
      v-if="sources.length > 0"
      class="divide-y divide-line"
    >
      <li
        v-for="source in sources"
        :key="source.id"
        class="px-4.5 py-2.5 flex flex-wrap items-center gap-2 text-sm"
      >
        <CandidateSourceBadge :source="source" />
        <span
          v-if="source.channel"
          class="text-muted"
        >
          {{ $t(`model.candidateSource.types.${source.type}`) }}
        </span>
        <CommonLink
          v-if="source.position && !hidePosition"
          :to="`/positions/${source.position.id}`"
          class="touch-area"
        >
          {{ source.position.name }}
        </CommonLink>
        <span
          v-if="source.user"
          class="text-muted"
        >
          {{ $t('model.candidateSource.addedBy', { name: source.user.fullName }) }}
        </span>
        <span class="ml-auto text-xs text-subtle">
          {{ $formatter.datetime(source.createdAt) }}
        </span>
      </li>
    </ul>
    <p
      v-else
      class="px-4.5 pt-1 pb-4 text-sm text-muted"
    >
      {{ $t('model.candidateSource.empty') }}
    </p>
  </div>
</template>

<script setup lang="ts">
import type { CandidateSource } from '~/repositories/resources'

withDefaults(defineProps<{
  sources: CandidateSource[]
  hidePosition?: boolean
}>(), {
  hidePosition: false,
})
</script>
