<template>
  <button
    type="button"
    :disabled="disabled"
    class="rounded-item disabled:cursor-not-allowed"
  >
    <slot />
  </button>
</template>

<script lang="ts" setup>
defineProps<{
  disabled?: boolean
}>()
</script>
