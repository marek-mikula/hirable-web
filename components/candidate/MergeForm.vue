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

    <div class="overflow-hidden rounded-section border border-line bg-surface">
      <div class="px-4.5 py-2.5 grid grid-cols-3 gap-3 bg-raised text-sm font-semibold text-content">
        <span>{{ $t('page.candidate.merge.attribute') }}</span>
        <CommonLink
          class="touch-area"
          :to="`/candidates/${candidate.id}`"
        >
          {{ candidate.fullName }}
        </CommonLink>
        <CommonLink
          class="touch-area"
          :to="`/candidates/${mergedCandidate.id}`"
        >
          {{ mergedCandidate.fullName }}
        </CommonLink>
      </div>
      <p class="px-4.5 py-2.5 text-sm text-muted border-t border-line">
        {{ differingAttributes.length > 0
          ? $t('page.candidate.merge.chooseAttributes', { candidate: candidate.fullName })
          : $t('page.candidate.merge.noDifferences') }}
      </p>
      <dl class="divide-y divide-line border-t border-line">
        <div
          v-for="attribute in mergeAttributes"
          :key="attribute"
          class="px-4.5 py-2.5 grid grid-cols-3 gap-3 items-center text-sm"
        >
          <dt class="font-medium text-content">
            {{ $t(`model.candidate.mergeAttributes.${attribute}`) }}
          </dt>
          <dd class="text-muted wrap-anywhere">
            {{ formatValue(candidate, attribute) }}
          </dd>
          <dd class="text-muted wrap-anywhere">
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

    <div class="overflow-hidden rounded-section border border-line bg-surface">
      <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
        <h2 class="text-section font-semibold text-content">
          {{ $t('page.candidate.merge.moved', { candidate: candidate.fullName }) }}
        </h2>
      </div>
      <dl class="divide-y divide-line">
        <div
          v-for="item in movedItems"
          :key="item.label"
          class="px-4.5 py-2.5 grid grid-cols-3 gap-3 text-sm"
        >
          <dt class="font-medium text-content">
            {{ $t(item.label) }}
          </dt>
          <dd class="col-span-2 text-muted">
            {{ item.count }}
          </dd>
        </div>
      </dl>
      <p class="px-4.5 py-2.5 text-sm text-muted border-t border-line">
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
