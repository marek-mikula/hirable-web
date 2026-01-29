<template>
  <span>{{ label }}</span>
</template>

<script lang="ts" setup>
import type { ValidityInterval } from '~/types/common'
import { getValidityRangeLabel } from '~/functions/advertisement'

const props = defineProps<{
  validity: ValidityInterval
}>()

const { t } = useI18n()
const formatter = useFormatter()

const label = computed<string>(() => getValidityRangeLabel(props.validity, t, date => formatter.date(date)))
</script>
