<template>
  <button
    type="button"
    :class="['flex min-h-11 w-full items-center gap-2 rounded-item px-2.5 py-2 text-left text-control lg:min-h-0', active ? 'bg-raised text-content' : 'text-muted hover:bg-raised hover:text-content']"
    role="menuitem"
    tabindex="-1"
    @click="(event) => emit('click', event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
defineProps<{
  active?: boolean
}>()

const emit = defineEmits<{
  (e: 'click', event: Event): void
}>()
</script>
