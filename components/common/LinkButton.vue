<template>
  <button
    type="button"
    class="rounded-item text-accent hover:text-content hover:underline"
    @click="emit('click', $event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  (e: 'click', event: PointerEvent): void
}>()
</script>
