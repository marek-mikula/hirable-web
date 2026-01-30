<template>
  <div
    v-if="publications.length > 0"
    class="flex flex-wrap gap-1"
  >
    <CommonBadge
      v-for="publication in publications"
      :key="publication.id"
      v-tooltip="getTooltip(publication)"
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
import type { ValidityInterval } from '~/types/common'
import { getPublicationName, getPublicationValidity, getValidityRangeLabel } from '~/functions/advertisement'

const props = defineProps<{
  publications: AdvertisementPublication[]
  advertisementValidity: ValidityInterval
}>()

const { t } = useI18n()
const formatter = useFormatter()

function getTooltip(publication: AdvertisementPublication): string {
  const availability = t(publication.isAvailable ? 'model.advertisementPublication.available' : 'model.advertisementPublication.unavailable')
  const validity = getValidityRangeLabel(getPublicationValidity(props.advertisementValidity, publication), t, date => formatter.date(date))

  return `${availability} · ${validity}`
}
</script>
