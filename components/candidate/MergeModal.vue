<template>
  <CommonModal
    :open="mergedCandidate !== null"
    :title="$t('modal.candidate.merge.title')"
    :title-icon="ArrowsPointingInIcon"
    @close="close"
    @hidden="clear"
  >
    <template #content>
      <CommonForm
        id="candidate-merge-form"
        v-slot="{ isLoading, firstError }"
        :handler="handler"
        class="divide-y divide-gray-200"
      >
        <div
          v-if="mergedCandidate"
          class="p-4 space-y-3"
        >
          <CommonAlert
            :title="$t('modal.candidate.merge.message', { candidate: candidate.fullName, mergedCandidate: mergedCandidate.fullName })"
            variant="warning"
            static
          />

          <p
            v-if="firstError('candidateId')"
            class="text-sm text-red-600"
          >
            {{ firstError('candidateId') }}
          </p>

          <p
            v-if="differingAttributes.length === 0"
            class="text-sm text-gray-500"
          >
            {{ $t('modal.candidate.merge.noDifferences') }}
          </p>

          <div
            v-else
            class="space-y-2"
          >
            <p class="text-sm text-gray-700">
              {{ $t('modal.candidate.merge.chooseAttributes') }}
            </p>
            <div
              v-for="attribute in differingAttributes"
              :key="attribute"
              class="grid grid-cols-3 gap-2 items-center text-sm"
            >
              <span class="font-medium text-gray-900">
                {{ $t(`model.candidate.mergeAttributes.${attribute}`) }}
              </span>
              <span class="text-gray-700 break-words">
                {{ formatValue(candidate, attribute) }}
              </span>
              <FormCheckbox
                :model-value="data.mergedAttributes.includes(attribute)"
                :name="`mergedAttributes-${attribute}`"
                :label="formatValue(mergedCandidate, attribute)"
                @update:model-value="toggleAttribute(attribute)"
              />
            </div>
          </div>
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
            :label="$t('modal.candidate.merge.submit')"
            :loading="isLoading"
          />
        </div>
      </CommonForm>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { ArrowsPointingInIcon } from '@heroicons/vue/24/outline'
import type { Candidate } from '~/repositories/resources'
import type { MergeAttribute, MergeData } from '~/repositories/candidate/inputs'
import type { FormHandler } from '~/types/components/common/form.types'
import type { CandidateMergeModalExpose } from '~/types/components/candidate/mergeModal.types'
import { getDifferingMergeAttributes, getMergeAttributeValue } from '~/functions/candidate'

const props = defineProps<{
  candidate: Candidate
}>()

const emit = defineEmits<{
  (e: 'merge', candidate: Candidate): void
}>()

const api = useApi()
const toaster = useToaster()
const formatter = useFormatter()
const { t } = useI18n()

const mergedCandidate = ref<Candidate | null>(null)
const data = ref<Omit<MergeData, 'candidateId'>>({
  mergedAttributes: [],
})

const differingAttributes = computed<MergeAttribute[]>(() => mergedCandidate.value
  ? getDifferingMergeAttributes(props.candidate, mergedCandidate.value)
  : [])

const handler: FormHandler = {
  async onSubmit(): Promise<void> {
    const response = await api.candidate.merge(props.candidate.id, {
      candidateId: mergedCandidate.value!.id,
      mergedAttributes: data.value.mergedAttributes,
    })

    await toaster.success({ title: 'toast.candidate.merge' })

    emit('merge', response._data!.data.candidate)

    close()
  },
}

function formatValue(candidate: Candidate, attribute: MergeAttribute): string {
  const value = getMergeAttributeValue(candidate, attribute)

  if (value === null) {
    return '-'
  }

  if (attribute === 'gender') {
    return t(`common.gender.${value}`)
  }

  if (attribute === 'language') {
    return t(`common.language.${value}`)
  }

  if (attribute === 'birthDate') {
    return formatter.date(value)
  }

  return value
}

function toggleAttribute(attribute: MergeAttribute): void {
  data.value.mergedAttributes = data.value.mergedAttributes.includes(attribute)
    ? data.value.mergedAttributes.filter(mergedAttribute => mergedAttribute !== attribute)
    : [...data.value.mergedAttributes, attribute]
}

function open(candidate: Candidate): void {
  mergedCandidate.value = candidate
}

function close(): void {
  mergedCandidate.value = null
}

function clear(): void {
  data.value.mergedAttributes = []
}

defineExpose<CandidateMergeModalExpose>({
  open,
  close,
})
</script>
