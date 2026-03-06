<template>
  <div :class="['bg-white rounded-md border border-gray-200 shadow-xs', large ? 'p-4' : 'p-3']">
    <dt :class="['flex items-center gap-x-1 font-medium text-gray-500', large ? 'text-base' : 'text-sm']">
      <span class="truncate">{{ label }}</span>
      <InformationCircleIcon
        v-if="tooltip"
        v-tooltip="tooltip"
        :class="['shrink-0 text-gray-400', large ? 'size-5' : 'size-4']"
      />
    </dt>
    <dd :class="['mt-1 font-semibold text-gray-900', large ? 'text-4xl' : 'text-2xl']">
      {{ value }}
    </dd>
    <dd
      v-if="hint"
      :class="['mt-1 text-gray-500', large ? 'text-sm' : 'text-xs']"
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
