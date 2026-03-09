<template>
  <CommonModal
    :open="opened"
    :title="positionCandidate ? $t('modal.position.candidate.detail.title', { candidate: positionCandidate.candidate.fullName, position: position.name }) : ''"
    :title-icon="UserIcon"
    width="full"
    @close="close"
    @hidden="clear"
  >
    <template #title-actions>
      <CommonButton
        v-if="candidate && policy.candidate.show(candidate)"
        variant="secondary"
        class="shrink-0"
        :size="2"
        :label="$t('modal.position.candidate.detail.candidateDetail')"
        :icon="ArrowTopRightOnSquareIcon"
        :to="`/candidates/${candidate.id}`"
      />
    </template>

    <template #content>
      <!-- loading spinner -->
      <div
        v-if="loading"
        class="p-4 flex justify-center"
      >
        <CommonSpinner
          variant="primary"
          size="size-8"
        />
      </div>

      <div
        v-else-if="positionCandidate && candidate"
        class="grid lg:grid-cols-2 p-3 lg:p-4 gap-3 lg:gap-4"
      >
        <div class="min-w-0 flex flex-col gap-3 lg:gap-4">
          <!-- candidate info -->
          <CandidateDetailInfo
            :candidate="candidate"
            @update="onCandidateUpdated"
          />

          <CandidateSourceList
            :sources="positionCandidate.sources"
            hide-position
          />
        </div>

        <!-- position candidate detail info -->
        <PositionCandidateDetailInfo
          :position="position"
          :position-candidate="positionCandidate"
          @update-action="onPositionCandidateActionUpdated"
          @delete-action="onPositionCandidateActionDeleted"
          @update-interviews="onInterviewsUpdated"
          @retry-score="onScoreRetried"
        />
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { ArrowTopRightOnSquareIcon, UserIcon } from '@heroicons/vue/24/outline'
import type {
  PositionShow,
  PositionCandidate,
  PositionCandidateAction,
  CandidateShow,
} from '~/repositories/resources'
import type { PositionCandidateDetailModalExpose } from '~/types/components/position/candidate/detailModal.types'

defineProps<{
  position: PositionShow
}>()

const emit = defineEmits<{
  (e: 'update', positionCandidate: PositionCandidate): void
  (e: 'update-candidate', candidate: CandidateShow): void
  (e: 'close'): void
}>()

const api = useApi()
const policy = usePolicy()

const loading = ref<boolean>(false)
const opened = ref<boolean>(false)

const candidate = ref<CandidateShow | null>(null)
const positionCandidate = ref<PositionCandidate | null>(null)

function onPositionCandidateActionUpdated(positionCandidateAction: PositionCandidateAction): void {
  const actionIndex = positionCandidate.value!.actions.findIndex(item => item.id === positionCandidateAction.id)

  if (actionIndex === -1) {
    return
  }

  positionCandidate.value!.actions.splice(actionIndex, 1, positionCandidateAction)

  emit('update', positionCandidate.value!)
}

function onPositionCandidateActionDeleted(positionCandidateAction: PositionCandidateAction): void {
  const actionIndex = positionCandidate.value!.actions.findIndex(item => item.id === positionCandidateAction.id)

  if (actionIndex === -1) {
    return
  }

  positionCandidate.value!.actions.splice(actionIndex, 1)
}

function onInterviewsUpdated(interviewsCount: number): void {
  positionCandidate.value!.interviewsCount = interviewsCount

  emit('update', positionCandidate.value!)
}

function onScoreRetried(newPositionCandidate: PositionCandidate): void {
  positionCandidate.value = newPositionCandidate

  emit('update', newPositionCandidate)
}

function onCandidateUpdated(newCandidate: CandidateShow): void {
  candidate.value = newCandidate
  positionCandidate.value!.candidate = newCandidate
  emit('update-candidate', newCandidate)
}

async function fetchData(): Promise<void> {
  loading.value = true

  const result = await handle<CandidateShow>(() => api.candidate.show(positionCandidate.value!.candidate.id).then(res => res._data!.data.candidate))

  loading.value = false

  if (!result.success) {
    return
  }

  candidate.value = result.result
}

function open(pc: PositionCandidate): void {
  positionCandidate.value = pc
  void fetchData()
  opened.value = true
}

function close(): void {
  opened.value = false
  emit('close')
}

function clear(): void {
  candidate.value = null
  positionCandidate.value = null
}

defineExpose<PositionCandidateDetailModalExpose>({
  open,
  close,
})
</script>
