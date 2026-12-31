<template>
  <NuxtLink
    class="text-accent hover:text-content hover:underline"
    :to="to"
    :href="href"
    :target="target"
  >
    <slot />
  </NuxtLink>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

defineProps<{
  to?: RouteLocationRaw
  href?: string
  target?: '_blank' | '_parent' | '_self' | '_top'
}>()
</script>
