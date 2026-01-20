<template>
  <div class="space-y-3">
    <div
      v-if="model.length > 0"
      class="border border-gray-200 rounded-md divide-y divide-gray-200 bg-white"
    >
      <div class="hidden lg:grid grid-cols-[1.5rem_minmax(0,1fr)_12.5rem_7rem_4.5rem_2rem] gap-3 px-3 py-2 bg-gray-50 rounded-t-md text-xs font-medium text-gray-500">
        <span>#</span>
        <span>{{ $t('model.positionRequirement.text') }}</span>
        <span>{{ $t('model.positionRequirement.category') }}</span>
        <span>{{ $t('model.positionRequirement.importance') }}</span>
        <span>{{ $t('model.positionRequirement.mandatory') }}</span>
      </div>

      <div
        v-for="(requirement, index) in model"
        :key="index"
        class="grid grid-cols-2 lg:grid-cols-[1.5rem_minmax(0,1fr)_12.5rem_7rem_4.5rem_2rem] gap-3 items-center px-3 py-2"
      >
        <span class="hidden lg:block text-sm text-gray-400">
          {{ index + 1 }}.
        </span>

        <FormInput
          v-model="requirement.text"
          class="col-span-2 lg:col-span-1"
          :name="`requirements[${index}][text]`"
          :placeholder="$t('component.position.requirements.textPlaceholder')"
          :maxlength="255"
          :error="firstError(`requirements.${index}.text`)"
          :disabled="disabled"
          required
        />

        <FormBasicSelect
          v-model="requirement.category"
          :name="`requirements[${index}][category]`"
          :options="categoryOptions"
          :error="firstError(`requirements.${index}.category`)"
          :disabled="disabled"
          required
        />

        <FormBasicSelect
          v-model="requirement.importance"
          :name="`requirements[${index}][importance]`"
          :options="importanceOptions"
          :error="firstError(`requirements.${index}.importance`)"
          :disabled="disabled"
          required
        />

        <div>
          <FormToggle
            v-model="requirement.mandatory"
            :name="`requirements[${index}][mandatory]`"
            :label="$t('model.positionRequirement.mandatory')"
            :error="firstError(`requirements.${index}.mandatory`)"
            :disabled="disabled"
            class="lg:[&_label+div]:hidden"
          />
        </div>

        <div class="flex justify-end">
          <CommonButton
            v-if="!disabled"
            v-tooltip="$t('common.action.delete')"
            :icon="TrashIcon"
            variant="blank"
            :size="1"
            class="text-gray-400 hover:text-red-600"
            @click="removeRequirement(index)"
          />
        </div>
      </div>
    </div>

    <p
      v-else
      class="text-sm text-gray-500"
    >
      {{ $t('component.position.requirements.empty') }}
    </p>

    <p
      v-if="firstError('requirements')"
      class="text-xs text-red-400"
    >
      {{ firstError('requirements') }}
    </p>

    <div
      v-if="!disabled"
      class="flex flex-wrap gap-2"
    >
      <CommonButton
        :icon="PlusIcon"
        :label="$t('component.position.requirements.add')"
        :disabled="model.length >= positionConfig.maxRequirements"
        variant="secondary"
        @click="addRequirement"
      />

      <CommonButton
        :icon="SparklesIcon"
        :label="$t('component.position.requirements.generate')"
        :loading="isGenerating"
        :disabled="!generateData.name"
        variant="secondary"
        @click="generateRequirements"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { PlusIcon, SparklesIcon, TrashIcon } from '@heroicons/vue/24/outline'
import type { SelectOption } from '~/types/common'
import type { GenerateRequirementsData, RequirementData } from '~/repositories/position/inputs'
import { REQUIREMENT_IMPORTANCE, SCORE_CATEGORY } from '~/types/enums'
import { positionConfig } from '~/config/position'

const props = withDefaults(defineProps<{
  generateData: GenerateRequirementsData
  firstError: (field: string, startsWith?: boolean) => string | null
  disabled?: boolean
}>(), {
  disabled: false,
})

const api = useApi()
const { t } = useI18n()
const modalConfirm = useModalConfirm()

const model = defineModel<RequirementData[]>({ required: true })

const isGenerating = ref<boolean>(false)

const categoryOptions = computed<SelectOption[]>(() => Object.values(SCORE_CATEGORY).map(category => ({
  value: category,
  label: t(`model.positionRequirement.categories.${category}`),
})))

const importanceOptions = computed<SelectOption[]>(() => [
  REQUIREMENT_IMPORTANCE.HIGH,
  REQUIREMENT_IMPORTANCE.MEDIUM,
  REQUIREMENT_IMPORTANCE.LOW,
].map(importance => ({
  value: importance,
  label: t(`model.positionRequirement.importances.${importance}`),
})))

function addRequirement(): void {
  model.value.push({
    text: '',
    category: SCORE_CATEGORY.HARD_SKILLS,
    mandatory: false,
    importance: REQUIREMENT_IMPORTANCE.MEDIUM,
  })
}

function removeRequirement(index: number): void {
  model.value.splice(index, 1)
}

async function generateRequirements(): Promise<void> {
  if (model.value.length > 0) {
    const confirmed = await modalConfirm.showConfirmModalPromise({
      title: t('modal.position.generateRequirements.title'),
      text: t('modal.position.generateRequirements.text'),
    })

    if (!confirmed) {
      return
    }
  }

  isGenerating.value = true

  const result = await handle(() => api.position.generateRequirements(props.generateData).then(response => response._data!.data.requirements))

  isGenerating.value = false

  if (!result.success) {
    return
  }

  model.value = result.result.map(requirement => ({
    text: requirement.text,
    category: requirement.category,
    mandatory: requirement.mandatory,
    importance: requirement.importance,
  }))
}
</script>
