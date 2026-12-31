<template>
  <h2 class="flex min-w-0 items-center gap-2 text-section font-semibold text-content">
    <component
      :is="icon"
      v-if="icon"
      class="size-4.5 shrink-0 text-muted"
    />
    <span class="min-w-0 truncate">{{ title }}</span>
  </h2>
</template>

<script setup lang="ts">
import type { AnyComponent } from '~/types/common'

defineProps<{
  title: string
  icon?: AnyComponent
}>()
</script>
