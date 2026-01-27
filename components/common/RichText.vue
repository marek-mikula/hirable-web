<template>
  <!-- eslint-disable vue/no-v-html -- the API sanitizes rich text with an allow-list before storing it -->
  <div
    class="rich-text"
    v-html="html"
  />
  <!-- eslint-enable vue/no-v-html -->
</template>

<script setup lang="ts">
defineProps<{
  html: string
}>()
</script>
