<template>
  <div class="flex size-10 items-center justify-center rounded-lg bg-primary-50 text-primary-600 ring-1 ring-primary-100 ring-inset">
    <component
      :is="icon"
      class="size-5"
    />
  </div>
</template>

<script setup lang="ts">
import type { AnyComponent } from '~/types/common'

defineProps<{
  icon: AnyComponent
}>()
</script>
