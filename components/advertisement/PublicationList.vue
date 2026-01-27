<template>
  <ul
    v-if="publications.length > 0"
    class="divide-y divide-gray-200 border border-gray-200 rounded-md"
  >
    <li
      v-for="publication in publications"
      :key="publication.id"
      class="p-2 space-y-1"
    >
      <p class="font-medium text-gray-900">
        {{ publication.channel.name }}<template v-if="publication.label">
          · {{ publication.label }}
        </template>
      </p>
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
        <span class="inline-flex items-center gap-1">
          <CalendarDaysIcon class="size-4 shrink-0" />
          <AdvertisementValidityRange :validity="getValidity(publication)" />
        </span>
        <span
          v-if="getValidity(publication).isLimitedByAdvertisement"
          class="inline-flex items-center gap-1 text-amber-600"
        >
          <ExclamationTriangleIcon class="size-4 shrink-0" />
          {{ $t('component.advertisement.publications.limitedByAdvertisement') }}
        </span>
      </p>
      <p class="flex items-center gap-1 text-xs text-gray-500 min-w-0">
        <LinkIcon class="size-4 shrink-0" />
        <CommonClipboard
          class="truncate"
          :value="publication.link"
        />
      </p>
    </li>
  </ul>

  <span v-else>-</span>
</template>

<script setup lang="ts">
import { CalendarDaysIcon, ExclamationTriangleIcon, LinkIcon } from '@heroicons/vue/24/outline'
import type { AdvertisementPublication } from '~/repositories/resources'
import type { PublicationValidity, ValidityInterval } from '~/types/common'
import { getPublicationValidity } from '~/functions/advertisement'

const props = defineProps<{
  advertisementValidity: ValidityInterval
  publications: AdvertisementPublication[]
}>()

function getValidity(publication: AdvertisementPublication): PublicationValidity {
  return getPublicationValidity(props.advertisementValidity, publication)
}
</script>
