<template>
  <CommonBadge
    variant="info"
    :label="$t(`model.company.roles.${role}`)"
  />
</template>

<script lang="ts" setup>
import type { ROLE } from '~/types/enums'

defineProps<{
  role: ROLE
}>()
</script>
