<template>
  <span>{{ label }}</span>
</template>

<script lang="ts" setup>
import type { Advertisement } from '~/repositories/resources'

const props = defineProps<{
  advertisement: Advertisement
}>()

const { t } = useI18n()
const formatter = useFormatter()

const label = computed<string>(() => {
  const { validFrom, validTo } = props.advertisement

  if (validFrom !== null && validTo !== null) {
    return t('model.advertisement.validityRange.range', { from: formatter.date(validFrom), to: formatter.date(validTo) })
  }

  if (validFrom !== null) {
    return t('model.advertisement.validityRange.from', { from: formatter.date(validFrom) })
  }

  if (validTo !== null) {
    return t('model.advertisement.validityRange.to', { to: formatter.date(validTo) })
  }

  return t('model.advertisement.validityRange.unlimited')
})
</script>
