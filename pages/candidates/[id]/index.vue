<template>
  <div class="grid lg:grid-cols-3 gap-3 lg:gap-4 items-start">
    <div class="col-span-1 lg:col-span-2 min-w-0 flex flex-col gap-3 lg:gap-4">
      <CandidateDuplicateAlert
        v-if="policy.candidate.update(candidate)"
        :candidate="candidate"
        @merge="onMerged"
      />

      <CandidateDetailInfo
        :candidate="candidate"
        @update="onUpdate"
      />

      <CandidateSourceList :sources="candidate.sources" />
    </div>

    <div class="col-span-1 flex flex-col gap-3 lg:gap-4">
      <NotePanel
        :key="candidate.id"
        :notable-type="NOTABLE_TYPE.CANDIDATE"
        :notable-id="candidate.id"
        :mention-searcher="createCompanyUsersSearcher(true)"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { CandidateShow } from '~/repositories/resources'
import { NOTABLE_TYPE } from '~/types/enums'
import { createCompanyUsersSearcher } from '~/functions/search'

defineProps<{
  candidate: CandidateShow
}>()

const emit = defineEmits<{
  (e: 'update', candidate: CandidateShow): void
}>()

const policy = usePolicy()

function onUpdate(candidate: CandidateShow): void {
  emit('update', candidate)
}

async function onMerged(): Promise<void> {
  await refreshNuxtData()
}
</script>
