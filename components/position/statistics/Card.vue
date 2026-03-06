<template>
  <section class="overflow-hidden bg-white shadow-xs rounded-md border border-gray-200">
    <h2 class="p-3 bg-gray-100 border-b border-gray-200 font-semibold text-gray-900">
      {{ title }}
    </h2>
    <div class="p-3">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>
