<template>
  <div class="flex items-center justify-center gap-2 rounded-control border border-danger/30 bg-danger/10 px-4 py-8 text-sm text-danger">
    <ExclamationTriangleIcon class="size-4 shrink-0" />
    {{ $t('common.error') }}
  </div>
</template>

<script setup lang="ts">
import { ExclamationTriangleIcon } from '@heroicons/vue/24/outline'
</script>
