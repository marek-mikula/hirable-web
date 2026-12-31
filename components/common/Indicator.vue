<template>
  <slot v-if="number === 0" />
  <span
    v-else
    class="relative inline-flex"
  >
    <span
      :class="['z-30 absolute inline-flex h-4.5 min-w-4.5 items-center justify-center px-1 text-2xs rounded-full -top-2 -right-2 font-semibold', {
        'bg-success text-canvas': variant === 'success',
        'bg-info text-canvas': variant === 'info',
        'bg-warning text-canvas': variant === 'warning',
        'bg-danger-solid text-on-solid': variant === 'danger',
        'bg-strong text-content': variant === 'secondary',
        'bg-primary text-on-solid': variant === 'primary',
      }]"
    >{{ number > 99 ? '99+' : number }}</span>
    <slot />
  </span>
</template>

<script setup lang="ts">
import type { IndicatorVariant } from '~/types/components/common/indicator.types'

withDefaults(defineProps<{
  number: number
  variant?: IndicatorVariant
}>(), {
  variant: 'success',
})
</script>
