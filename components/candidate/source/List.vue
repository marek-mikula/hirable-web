<template>
  <div class="overflow-hidden bg-white shadow-xs rounded-md border border-gray-200">
    <div class="p-3 bg-gray-100">
      <h2 class="font-semibold text-gray-900">
        {{ $t('model.candidateSource.title') }}
      </h2>
    </div>
    <ul
      v-if="sources.length > 0"
      class="divide-y divide-gray-200"
    >
      <li
        v-for="source in sources"
        :key="source.id"
        class="p-3 flex flex-wrap items-center gap-2 text-sm"
      >
        <CandidateSourceBadge :source="source" />
        <span
          v-if="source.channel"
          class="text-gray-700"
        >
          {{ $t(`model.candidateSource.types.${source.type}`) }}
        </span>
        <CommonLink
          v-if="source.position && !hidePosition"
          :to="`/positions/${source.position.id}`"
        >
          {{ source.position.name }}
        </CommonLink>
        <span
          v-if="source.user"
          class="text-gray-500"
        >
          {{ $t('model.candidateSource.addedBy', { name: source.user.fullName }) }}
        </span>
        <span class="ml-auto text-xs text-gray-400">
          {{ $formatter.datetime(source.createdAt) }}
        </span>
      </li>
    </ul>
    <p
      v-else
      class="p-3 text-sm text-gray-500"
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
