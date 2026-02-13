<template>
  <CommonModal
    :open="opened"
    :title="$t('modal.position.candidate.store.title')"
    :title-icon="LinkIcon"
    @close="close"
    @hidden="clear"
  >
    <template #content>
      <CommonForm
        id="position-candidate-store-form"
        v-slot="{ isLoading, firstError }"
        :handler="handler"
        class="divide-y divide-gray-200"
      >
        <div class="p-4 space-y-3">
          <FormSelect
            v-if="position"
            v-model="positionId"
            name="positionId"
            :label="$t('modal.position.candidate.store.position')"
            :options="[{ value: position.id, label: position.name }]"
            disabled
          />
          <FormSearchSelect
            v-else
            v-model="positionId"
            name="positionId"
            :label="$t('modal.position.candidate.store.position')"
            :searcher="createEditablePositionsSearcher([POSITION_STATE.OPENED])"
            required
          />

          <FormSelect
            v-if="candidate"
            v-model="data.candidateId"
            name="candidateId"
            :label="$t('modal.position.candidate.store.candidate')"
            :error="firstError('candidateId')"
            :options="[{ value: candidate.id, label: candidate.fullName }]"
            disabled
          />
          <FormSearchSelect
            v-else
            v-model="data.candidateId"
            name="candidateId"
            :label="$t('modal.position.candidate.store.candidate')"
            :error="firstError('candidateId')"
            :searcher="createCompanyCandidatesSearcher()"
            required
          />
        </div>

        <div class="p-4 flex items-center justify-between">
          <CommonButton
            variant="secondary"
            :label="$t('common.action.close')"
            @click="close"
          />
          <CommonButton
            type="submit"
            variant="primary"
            :label="$t('common.action.confirm')"
            :loading="isLoading"
            :disabled="!positionId || !data.candidateId"
          />
        </div>
      </CommonForm>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { LinkIcon } from '@heroicons/vue/24/outline'
import type { Candidate, Position, PositionCandidate } from '~/repositories/resources'
import type { FormHandler } from '~/types/components/common/form.types'
import type { StoreData } from '~/repositories/positionCandidate/inputs'
import type { PositionCandidateStoreModalExpose } from '~/types/components/position/candidate/storeModal.types'
import { createCompanyCandidatesSearcher, createEditablePositionsSearcher } from '~/functions/search'
import { POSITION_STATE } from '~/types/enums'

const props = defineProps<{
  position?: Position
  candidate?: Candidate
}>()

const emit = defineEmits<{
  (e: 'create', positionCandidate: PositionCandidate): void
}>()

const toaster = useToaster()
const api = useApi()

const opened = ref<boolean>(false)
const positionId = ref<number | null>(null)

const data = ref<StoreData>({
  candidateId: null,
})

const handler: FormHandler = {
  async onSubmit(): Promise<void> {
    const response = await api.positionCandidate.store(positionId.value!, data.value)

    await toaster.success({ title: 'toast.position.candidate.store' })

    emit('create', response._data!.data.positionCandidate)

    close()
  },
}

function clear(): void {
  positionId.value = null
  data.value.candidateId = null
}

function open(): void {
  positionId.value = props.position?.id ?? null
  data.value.candidateId = props.candidate?.id ?? null
  opened.value = true
}

function close(): void {
  opened.value = false
}

defineExpose<PositionCandidateStoreModalExpose>({
  open,
  close,
})
</script>
