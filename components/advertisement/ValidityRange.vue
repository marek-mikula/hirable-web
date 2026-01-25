<template>
  <span>{{ label }}</span>
</template>

<script lang="ts" setup>
import type { ValidityInterval } from '~/types/common'

const props = defineProps<{
  validity: ValidityInterval
}>()

const { t } = useI18n()
const formatter = useFormatter()

const label = computed<string>(() => {
  const { validFrom, validTo } = props.validity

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
