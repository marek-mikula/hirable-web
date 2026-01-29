<template>
  <div
    v-if="publications.length > 0"
    class="flex flex-wrap gap-1"
  >
    <CommonBadge
      v-for="publication in publications"
      :key="publication.id"
      v-tooltip="$t(publication.isAvailable ? 'model.advertisementPublication.available' : 'model.advertisementPublication.unavailable')"
      :variant="publication.isAvailable ? 'success' : 'secondary'"
      :icon="publication.isAvailable ? CheckCircleIcon : XCircleIcon"
      :label="getPublicationName(publication)"
    />
  </div>
  <span v-else>-</span>
</template>

<script setup lang="ts">
import { CheckCircleIcon, XCircleIcon } from '@heroicons/vue/24/outline'
import type { AdvertisementPublication } from '~/repositories/resources'
import { getPublicationName } from '~/functions/advertisement'

defineProps<{
  publications: AdvertisementPublication[]
}>()
</script>
