<template>
  <CandidateSourceList :sources="candidate.sources" />
</template>

<script lang="ts" setup>
import type { CandidateShow } from '~/repositories/resources'

defineProps<{
  candidate: CandidateShow
}>()

const { t } = useI18n()

useHead({
  title: () => t('page.candidate.detail.tabs.history'),
})
</script>
