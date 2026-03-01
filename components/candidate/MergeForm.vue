<template>
  <CommonForm
    id="candidate-merge-form"
    v-slot="{ isLoading, firstError }"
    :handler="handler"
    class="space-y-3 lg:space-y-4"
  >
    <CommonAlert
      :title="$t('page.candidate.merge.message', { candidate: candidate.fullName, mergedCandidate: mergedCandidate.fullName })"
      variant="warning"
      static
    />

    <CommonAlert
      v-if="firstError('candidateId')"
      :title="firstError('candidateId')!"
      variant="danger"
      static
    />

    <div class="overflow-hidden bg-white shadow-xs rounded-md border border-gray-200">
      <div class="p-3 grid grid-cols-3 gap-3 bg-gray-100 text-sm font-semibold text-gray-900">
        <span>{{ $t('page.candidate.merge.attribute') }}</span>
        <CommonLink :to="`/candidates/${candidate.id}`">
          {{ candidate.fullName }}
        </CommonLink>
        <CommonLink :to="`/candidates/${mergedCandidate.id}`">
          {{ mergedCandidate.fullName }}
        </CommonLink>
      </div>
      <p class="p-3 text-sm text-gray-500 border-t border-gray-200">
        {{ differingAttributes.length > 0
          ? $t('page.candidate.merge.chooseAttributes', { candidate: candidate.fullName })
          : $t('page.candidate.merge.noDifferences') }}
      </p>
      <dl class="divide-y divide-gray-200 border-t border-gray-200">
        <div
          v-for="attribute in mergeAttributes"
          :key="attribute"
          class="p-3 grid grid-cols-3 gap-3 items-center text-sm"
        >
          <dt class="font-medium text-gray-900">
            {{ $t(`model.candidate.mergeAttributes.${attribute}`) }}
          </dt>
          <dd class="text-gray-700 break-words">
            {{ formatValue(candidate, attribute) }}
          </dd>
          <dd class="text-gray-700 break-words">
            <FormCheckbox
              v-if="differingAttributes.includes(attribute)"
              :model-value="mergedAttributes.includes(attribute)"
              :name="`mergedAttributes-${attribute}`"
              :label="formatValue(mergedCandidate, attribute)"
              @update:model-value="toggleAttribute(attribute)"
            />
            <template v-else>
              {{ formatValue(mergedCandidate, attribute) }}
            </template>
          </dd>
        </div>
      </dl>
    </div>

    <div class="overflow-hidden bg-white shadow-xs rounded-md border border-gray-200">
      <div class="p-3 bg-gray-100">
        <h2 class="font-semibold text-gray-900">
          {{ $t('page.candidate.merge.moved', { candidate: candidate.fullName }) }}
        </h2>
      </div>
      <dl class="divide-y divide-gray-200">
        <div
          v-for="item in movedItems"
          :key="item.label"
          class="p-3 grid grid-cols-3 gap-3 text-sm"
        >
          <dt class="font-medium text-gray-900">
            {{ $t(item.label) }}
          </dt>
          <dd class="col-span-2 text-gray-700">
            {{ item.count }}
          </dd>
        </div>
      </dl>
      <p class="p-3 text-sm text-gray-500 border-t border-gray-200">
        {{ $t('page.candidate.merge.sharedPositions') }}
      </p>
    </div>

    <div class="flex items-center justify-between">
      <CommonButton
        variant="secondary"
        :label="$t('common.action.back')"
        :to="`/candidates/${candidate.id}`"
      />
      <CommonButton
        type="submit"
        variant="primary"
        :label="$t('page.candidate.merge.submit')"
        :loading="isLoading"
      />
    </div>
  </CommonForm>
</template>

<script setup lang="ts">
import type { Candidate, CandidateShow } from '~/repositories/resources'
import type { MergeAttribute } from '~/repositories/candidate/inputs'
import type { FormHandler } from '~/types/components/common/form.types'
import { getDifferingMergeAttributes, getMergeAttributeValue, mergeAttributes } from '~/functions/candidate'

const props = defineProps<{
  candidate: CandidateShow
  mergedCandidate: CandidateShow
}>()

const emit = defineEmits<{
  (e: 'merge', candidate: Candidate): void
}>()

const api = useApi()
const toaster = useToaster()
const formatter = useFormatter()
const { t } = useI18n()

const mergedAttributes = ref<MergeAttribute[]>([])

const differingAttributes = computed<MergeAttribute[]>(() => getDifferingMergeAttributes(props.candidate, props.mergedCandidate))

const movedItems = computed<{ label: string, count: number }[]>(() => [
  { label: 'page.candidate.detail.tabs.positions', count: props.mergedCandidate.positionCandidatesCount },
  { label: 'model.candidateSource.title', count: props.mergedCandidate.sources.length },
  { label: 'page.candidate.merge.files', count: props.mergedCandidate.cvs.length + props.mergedCandidate.otherFiles.length },
])

const handler: FormHandler = {
  async onSubmit(): Promise<void> {
    const response = await api.candidate.merge(props.candidate.id, {
      candidateId: props.mergedCandidate.id,
      mergedAttributes: mergedAttributes.value,
    })

    await toaster.success({ title: 'toast.candidate.merge' })

    emit('merge', response._data!.data.candidate)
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
  mergedAttributes.value = mergedAttributes.value.includes(attribute)
    ? mergedAttributes.value.filter(mergedAttribute => mergedAttribute !== attribute)
    : [...mergedAttributes.value, attribute]
}
</script>
