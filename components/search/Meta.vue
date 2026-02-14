<template>
  <span class="inline-flex min-w-0 items-center gap-1">
    <component
      :is="icon"
      class="size-4 shrink-0 text-gray-400"
    />
    <span class="truncate"><slot /></span>
  </span>
</template>

<script setup lang="ts">
import type { AnyComponent } from '~/types/common'

defineProps<{
  icon: AnyComponent
}>()
</script>
