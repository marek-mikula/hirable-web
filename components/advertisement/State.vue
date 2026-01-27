<template>
  <div class="inline-flex flex-wrap items-center gap-1">
    <CommonBadge
      v-tooltip="$t(`tooltip.advertisement.states.${advertisement.state}`)"
      :variant="stateVariants[advertisement.state]"
      :label="$t(`model.advertisement.states.${advertisement.state}`)"
      :icon="stateIcons[advertisement.state]"
    />
    <CommonBadge
      v-if="validity"
      v-tooltip="$t(`tooltip.advertisement.validities.${validity}`)"
      :variant="validityVariants[validity]"
      :label="$t(`model.advertisement.validities.${validity}`)"
      :icon="validityIcons[validity]"
    />
  </div>
</template>

<script lang="ts" setup>
import { CalendarIcon, ClockIcon, MegaphoneIcon, PauseIcon, PencilIcon } from '@heroicons/vue/24/outline'
import type { Advertisement } from '~/repositories/resources'
import type { BadgeVariant } from '~/types/components/common/badge.types'
import type { AnyComponent } from '~/types/common'
import { ADVERTISEMENT_STATE, ADVERTISEMENT_VALIDITY } from '~/types/enums'
import { getAdvertisementValidity } from '~/functions/advertisement'
import { advertisementConfig } from '~/config/advertisement'

const props = defineProps<{
  advertisement: Advertisement
}>()

const moment = useMoment()

const stateVariants: { [key in ADVERTISEMENT_STATE]: BadgeVariant } = {
  [ADVERTISEMENT_STATE.DRAFT]: 'info',
  [ADVERTISEMENT_STATE.ACTIVE]: 'success',
  [ADVERTISEMENT_STATE.PAUSED]: 'warning',
}

const stateIcons: { [key in ADVERTISEMENT_STATE]: AnyComponent } = {
  [ADVERTISEMENT_STATE.DRAFT]: PencilIcon,
  [ADVERTISEMENT_STATE.ACTIVE]: MegaphoneIcon,
  [ADVERTISEMENT_STATE.PAUSED]: PauseIcon,
}

const validityVariants: { [key in ADVERTISEMENT_VALIDITY]: BadgeVariant } = {
  [ADVERTISEMENT_VALIDITY.SCHEDULED]: 'info',
  [ADVERTISEMENT_VALIDITY.EXPIRED]: 'secondary',
}

const validityIcons: { [key in ADVERTISEMENT_VALIDITY]: AnyComponent } = {
  [ADVERTISEMENT_VALIDITY.SCHEDULED]: CalendarIcon,
  [ADVERTISEMENT_VALIDITY.EXPIRED]: ClockIcon,
}

const validity = computed<ADVERTISEMENT_VALIDITY | null>(() => {
  return getAdvertisementValidity(props.advertisement, moment().format(advertisementConfig.dateFormat))
})
</script>
