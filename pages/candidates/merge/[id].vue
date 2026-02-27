<template>
  <div>
    <CandidateMergeForm
      :candidate="data.candidate"
      :merged-candidate="data.mergedCandidate"
      @merge="onMerged"
    />

    <ClientOnly>
      <teleport to="#page-title">
        <LayoutPageTitle
          :title="$t('page.candidate.merge.title')"
          :subtitle="data.candidate.fullName"
          :icon="ArrowsPointingInIcon"
        />
      </teleport>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { ArrowsPointingInIcon } from '@heroicons/vue/24/outline'
import type { CandidateShow } from '~/repositories/resources'

definePageMeta({
  layout: 'app',
  middleware: 'auth',
})

const api = useApi()
const policy = usePolicy()
const { t } = useI18n()
const id = useRouteParam<number>('id', val => parseInt(val))
const duplicateId = useRouteQuery<number | null>('duplicate', val => parseInt(val))

if (!duplicateId.value) {
  throw createError({ status: 404, fatal: true })
}

const { data } = await useRequiredAsyncData<{
  candidate: CandidateShow
  mergedCandidate: CandidateShow
}>(
  () => `candidate-merge-${id.value}-${duplicateId.value}`,
  async () => {
    const nuxtApp = useNuxtApp()
    const candidate = await nuxtApp.runWithContext(() => api.candidate.show(id.value).then(response => response._data!.data.candidate))
    const mergedCandidate = await nuxtApp.runWithContext(() => api.candidate.show(duplicateId.value!).then(response => response._data!.data.candidate))
    return { candidate, mergedCandidate }
  },
)

if (!policy.candidate.update(data.value.candidate) || !policy.candidate.update(data.value.mergedCandidate)) {
  throw createError({ status: 403, fatal: true })
}

useHead({
  title: () => t('page.candidate.merge.title'),
})

async function onMerged(): Promise<void> {
  await navigateTo(`/candidates/${data.value.candidate.id}`)
}
</script>
