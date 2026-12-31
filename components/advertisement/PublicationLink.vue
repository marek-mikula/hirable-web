<template>
  <span class="inline-flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
    <span class="inline-flex items-center gap-1">
      <LinkIcon class="size-4 shrink-0" />
      <CommonClipboard
        :value="link"
        :label="$t('component.advertisement.publications.copyLink')"
      />
    </span>
    <a
      :href="link"
      target="_blank"
      rel="noopener noreferrer"
      class="touch-area inline-flex items-center gap-1 hover:underline"
    >
      <ArrowTopRightOnSquareIcon class="size-4 shrink-0" />
      {{ $t('component.advertisement.publications.openLink') }}
    </a>
  </span>
</template>

<script setup lang="ts">
import { ArrowTopRightOnSquareIcon, LinkIcon } from '@heroicons/vue/24/outline'

defineProps<{
  link: string
}>()
</script>
