<template>
  <div
    v-if="duplicates.length > 0"
    class="rounded-md border border-yellow-300 bg-yellow-50 p-3 space-y-2"
  >
    <p class="text-sm font-medium text-yellow-800">
      {{ $t('component.candidate.duplicates.title') }}
    </p>
    <ul class="divide-y divide-yellow-200">
      <li
        v-for="duplicate in duplicates"
        :key="duplicate.id"
        class="py-2 flex items-center gap-2 text-sm"
      >
        <div class="flex-1 min-w-0">
          <CommonLink :to="`/candidates/${duplicate.id}`">
            {{ duplicate.fullName }}
          </CommonLink>
          <p class="truncate text-xs text-gray-500">
            {{ duplicate.email }} · {{ duplicate.phone }}
          </p>
        </div>
        <CommonButton
          variant="secondary"
          :size="1"
          :label="$t('component.candidate.duplicates.merge')"
          @click="mergeModal?.open(duplicate)"
        />
      </li>
    </ul>

    <CandidateMergeModal
      ref="mergeModal"
      :candidate="candidate"
      @merge="onMerged"
    />
  </div>
</template>

<script setup lang="ts">
import type { Candidate } from '~/repositories/resources'
import type { CandidateMergeModalExpose } from '~/types/components/candidate/mergeModal.types'

const props = defineProps<{
  candidate: Candidate
}>()

const emit = defineEmits<{
  (e: 'merge', candidate: Candidate): void
}>()

const api = useApi()

const duplicates = ref<Candidate[]>([])

const mergeModal = useTemplateRef<CandidateMergeModalExpose>('mergeModal')

async function loadDuplicates(): Promise<void> {
  const result = await handle(() => api.candidate.duplicateIndex(props.candidate.id).then(response => response._data!.data.candidates))

  duplicates.value = result.success ? result.result : []
}

function onMerged(candidate: Candidate): void {
  emit('merge', candidate)
}

watch(() => props.candidate.updatedAt, () => {
  void loadDuplicates()
})

onMounted(() => {
  void loadDuplicates()
})
</script>
