<template>
  <div
    :class="['floating-panel max-h-60 overflow-y-auto divide-y divide-strong focus:outline-hidden', width]"
    role="menu"
    tabindex="-1"
  >
    <div
      v-for="(slot, name) in $slots"
      :key="name"
      class="p-1.25"
      role="none"
    >
      <component :is="slot" />
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  width?: string
}>(), {
  width: 'w-44',
})
</script>
