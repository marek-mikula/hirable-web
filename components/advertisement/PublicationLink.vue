<template>
  <span class="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-gray-500">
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
      class="inline-flex items-center gap-1 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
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
