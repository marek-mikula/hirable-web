<template>
  <span
    v-tooltip="$t('component.candidate.score.failed')"
    class="inline-flex"
  >
    <CommonBadge
      :label="$t('model.positionCandidate.scoreFailed')"
      variant="danger"
      :icon="ExclamationTriangleIcon"
    />
  </span>
</template>

<script lang="ts" setup>
import { ExclamationTriangleIcon } from '@heroicons/vue/24/outline'
</script>
