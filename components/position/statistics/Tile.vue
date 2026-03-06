<template>
  <div class="bg-white rounded-md border border-gray-200 shadow-xs p-3">
    <dt class="flex items-center gap-x-1 text-sm font-medium text-gray-500">
      <span class="truncate">{{ label }}</span>
      <InformationCircleIcon
        v-if="tooltip"
        v-tooltip="tooltip"
        class="size-4 shrink-0 text-gray-400"
      />
    </dt>
    <dd class="mt-1 text-2xl font-semibold text-gray-900">
      {{ value }}
    </dd>
    <dd
      v-if="hint"
      class="mt-1 text-xs text-gray-500"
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
}>(), {
  hint: null,
  tooltip: null,
})
</script>
