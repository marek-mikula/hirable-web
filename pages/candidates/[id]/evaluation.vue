<template>
  <CandidateEvaluationList :evaluations="evaluations" />
</template>

<script lang="ts" setup>
import type { CandidateShow } from '~/repositories/resources'

const props = defineProps<{
  candidate: CandidateShow
}>()

const { t } = useI18n()
const api = useApi()

const { data: evaluations, refresh } = await useRequiredAsyncData(
  () => `candidate-evaluations-${props.candidate.id}`,
  () => api.candidate.evaluationIndex(props.candidate.id).then(response => response._data!.data.positionCandidateEvaluations),
)

useHead({
  title: () => t('page.candidate.detail.tabs.evaluation'),
})

watch(() => props.candidate.evaluationsCount, async () => {
  await refresh()
})
</script>
