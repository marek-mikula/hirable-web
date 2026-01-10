<template>
  <a
    :href="link"
    target="_blank"
    class="inline-block hover:opacity-75"
  >
    <img
      v-if="type === 'linkedin'"
      v-tooltip="$t('model.common.linkedin')"
      src="assets/images/icons/linkedin.svg"
      alt="LinkedIn icon"
    >
    <img
      v-else-if="type === 'instagram'"
      v-tooltip="$t('model.common.instagram')"
      src="assets/images/icons/instagram.svg"
      alt="Instagram icon"
    >
    <img
      v-else-if="type === 'github'"
      v-tooltip="$t('model.common.github')"
      src="assets/images/icons/github.svg"
      alt="Github icon"
    >
    <GlobeAltIcon
      v-else-if="type === 'portfolio'"
      v-tooltip="$t('model.common.portfolio')"
    />
  </a>
</template>

<script lang="ts" setup>
import { GlobeAltIcon } from '@heroicons/vue/24/outline'
import type { CandidateLinkType } from '~/types/components/candidate/link.types'

defineProps<{
  link: string
  type: CandidateLinkType
}>()
</script>
