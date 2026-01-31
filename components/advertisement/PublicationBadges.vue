<template>
  <div
    v-if="publications.length > 0"
    class="flex flex-nowrap items-center gap-1"
  >
    <CommonBadge
      v-for="publication in visiblePublications"
      :key="publication.id"
      v-tooltip="getTooltip(publication)"
      class="shrink-0"
      :variant="publication.isAvailable ? 'success' : 'secondary'"
      :icon="publication.isAvailable ? CheckCircleIcon : XCircleIcon"
      :label="getPublicationName(publication)"
    />
    <CommonBadge
      v-if="hiddenPublications.length > 0"
      v-tooltip="{ content: hiddenPublicationsTooltip, html: true }"
      class="shrink-0"
      variant="secondary"
      :label="`+${hiddenPublications.length}`"
    />
  </div>
  <span v-else>-</span>
</template>

<script setup lang="ts">
import _ from 'lodash'
import { CheckCircleIcon, XCircleIcon } from '@heroicons/vue/24/outline'
import type { AdvertisementPublication } from '~/repositories/resources'
import type { ValidityInterval } from '~/types/common'
import { getPublicationName, getPublicationValidity, getValidityRangeLabel } from '~/functions/advertisement'
import { advertisementConfig } from '~/config/advertisement'

const props = defineProps<{
  publications: AdvertisementPublication[]
  advertisementValidity: ValidityInterval
}>()

const { t } = useI18n()
const formatter = useFormatter()

const visiblePublications = computed<AdvertisementPublication[]>(() => props.publications.slice(0, advertisementConfig.maxVisiblePublications))
const hiddenPublications = computed<AdvertisementPublication[]>(() => props.publications.slice(advertisementConfig.maxVisiblePublications))
const hiddenPublicationsTooltip = computed<string>(() => hiddenPublications.value
  .map(publication => _.escape(`${getPublicationName(publication)} – ${getTooltip(publication)}`))
  .join('<br>'))

function getTooltip(publication: AdvertisementPublication): string {
  const availability = t(publication.isAvailable ? 'model.advertisementPublication.available' : 'model.advertisementPublication.unavailable')
  const validity = getValidityRangeLabel(getPublicationValidity(props.advertisementValidity, publication), t, date => formatter.date(date))

  return `${availability} · ${validity}`
}
</script>
