<template>
  <div class="flex flex-col items-center rounded-section border border-dashed border-strong px-4 py-12 text-center">
    <div class="flex size-12 items-center justify-center rounded-full bg-raised">
      <MagnifyingGlassIcon class="size-6 text-muted" />
    </div>
    <h3 class="mt-4 text-sm font-semibold text-content">
      {{ $t('page.search.empty.title') }}
    </h3>
    <p class="mt-1 max-w-md text-sm text-muted">
      {{ $t('page.search.empty.hint') }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'
</script>
