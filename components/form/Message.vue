<template>
  <p
    v-if="error"
    class="flex items-start gap-1.5 text-control text-danger"
  >
    <ExclamationCircleIcon class="mt-0.5 size-3.75 shrink-0" />
    <span class="min-w-0">{{ error }}</span>
  </p>
  <p
    v-else-if="hint"
    class="text-control text-subtle"
  >
    {{ hint }}
  </p>
</template>

<script setup lang="ts">
import { ExclamationCircleIcon } from '@heroicons/vue/24/outline'

defineProps<{
  error?: string | null
  hint?: string | null
}>()
</script>
