<template>
  <section class="overflow-hidden rounded-section border border-line bg-surface">
    <h2 class="px-4.5 pt-4 pb-2 text-section font-semibold text-content">
      {{ title }}
    </h2>
    <div class="px-4.5 pt-2 pb-4.5">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>
