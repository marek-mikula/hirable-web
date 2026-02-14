<template>
  <div class="flex flex-col items-center rounded-lg bg-white px-4 py-12 text-center ring-1 ring-gray-200">
    <div class="flex size-12 items-center justify-center rounded-full bg-gray-100">
      <MagnifyingGlassIcon class="size-6 text-gray-400" />
    </div>
    <h3 class="mt-4 text-sm font-semibold text-gray-900">
      {{ $t('page.search.empty.title') }}
    </h3>
    <p class="mt-1 max-w-md text-sm text-gray-500">
      {{ $t('page.search.empty.hint') }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'
</script>
