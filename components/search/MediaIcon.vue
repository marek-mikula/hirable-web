<template>
  <div class="flex size-10 items-center justify-center rounded-control bg-raised text-muted">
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
