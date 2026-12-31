<template>
  <span
    class="inline-flex items-center gap-0.5 text-warning"
    role="img"
    :aria-label="`${stars}/5`"
  >
    <StarIcon
      v-for="star in stars"
      :key="star"
      class="size-4 fill-current"
    />
  </span>
</template>

<script setup lang="ts">
import { StarIcon } from '@heroicons/vue/24/outline'

defineProps<{
  stars: number
}>()
</script>
