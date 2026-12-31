<template>
  <div class="space-y-3">
    <div
      v-for="(experience, index) in model"
      :key="index"
      class="rounded-card border border-strong bg-raised p-3.5 space-y-3"
    >
      <div class="flex items-start gap-3">
        <FormInput
          v-model="experience.position"
          class="flex-1 min-w-0"
          :name="`experience[${index}][position]`"
          :label="$t('model.candidate.experience.position')"
          :maxlength="255"
          :error="firstError(`experience.${index}.position`)"
          required
        />

        <CommonButton
          v-tooltip="$t('common.action.delete')"
          :icon="TrashIcon"
          variant="blank"
          :size="1"
          class="mt-7 text-muted hover:text-danger"
          @click="removeExperience(index)"
        />
      </div>

      <FormInput
        v-model="experience.employer"
        :name="`experience[${index}][employer]`"
        :label="$t('model.candidate.experience.employer')"
        :maxlength="255"
        :error="firstError(`experience.${index}.employer`)"
      />

      <div class="grid sm:grid-cols-2 gap-3">
        <FormInput
          v-model="experience.from"
          type="date"
          :name="`experience[${index}][from]`"
          :label="$t('model.candidate.experience.from')"
          :error="firstError(`experience.${index}.from`)"
        />

        <FormInput
          v-model="experience.to"
          type="date"
          :name="`experience[${index}][to]`"
          :label="$t('model.candidate.experience.to')"
          :error="firstError(`experience.${index}.to`)"
        />
      </div>

      <FormTextarea
        v-model="experience.description"
        :name="`experience[${index}][description]`"
        :label="$t('model.candidate.experience.description')"
        :maxlength="1000"
        height="h-24"
        :error="firstError(`experience.${index}.description`)"
      />
    </div>

    <p
      v-if="model.length === 0"
      class="text-sm text-muted"
    >
      {{ $t('component.candidate.experience.empty') }}
    </p>

    <p
      v-if="firstError('experience')"
      class="text-control text-danger"
    >
      {{ firstError('experience') }}
    </p>

    <CommonButton
      :icon="PlusIcon"
      :label="$t('component.candidate.experience.add')"
      :disabled="model.length >= candidateConfig.maxExperience"
      variant="secondary"
      @click="addExperience"
    />
  </div>
</template>

<script setup lang="ts">
import { PlusIcon, TrashIcon } from '@heroicons/vue/24/outline'
import type { CandidateExperience } from '~/repositories/resources'
import { candidateConfig } from '~/config/candidate'

defineProps<{
  firstError: (field: string, startsWith?: boolean) => string | null
}>()

const model = defineModel<CandidateExperience[]>({ required: true })

function addExperience(): void {
  model.value.push({
    position: '',
    employer: null,
    from: null,
    to: null,
    description: null,
  })
}

function removeExperience(index: number): void {
  model.value.splice(index, 1)
}
</script>
