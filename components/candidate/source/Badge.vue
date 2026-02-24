<template>
  <CommonBadge
    v-tooltip="`${$t(`model.candidateSource.types.${source.type}`)} · ${$formatter.datetime(source.createdAt)}`"
    :label="getCandidateSourceLabel(source, t)"
    variant="secondary"
  />
</template>

<script setup lang="ts">
import type { CandidateSource } from '~/repositories/resources'
import { getCandidateSourceLabel } from '~/functions/candidate'

defineProps<{
  source: CandidateSource
}>()

const { t } = useI18n()
</script>
