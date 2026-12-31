<template>
  <div :class="['rounded-card border', large ? 'border-line bg-surface p-4' : 'border-strong bg-raised p-3']">
    <dt :class="['flex items-center gap-x-1 font-medium text-muted', large ? 'text-sm' : 'text-control']">
      <span class="truncate">{{ label }}</span>
      <InformationCircleIcon
        v-if="tooltip"
        v-tooltip="tooltip"
        :class="['shrink-0 text-subtle', large ? 'size-5' : 'size-4']"
      />
    </dt>
    <dd :class="['mt-1 font-semibold text-content', large ? 'text-title' : 'text-lg']">
      {{ value }}
    </dd>
    <dd
      v-if="hint"
      :class="['mt-1 text-muted', large ? 'text-sm' : 'text-xs']"
    >
      {{ hint }}
    </dd>
  </div>
</template>

<script setup lang="ts">
import { InformationCircleIcon } from '@heroicons/vue/24/outline'

withDefaults(defineProps<{
  label: string
  value: string | number
  hint?: string | null
  tooltip?: string | null
  large?: boolean
}>(), {
  hint: null,
  tooltip: null,
  large: false,
})
</script>
