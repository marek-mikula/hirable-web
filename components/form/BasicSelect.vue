<template>
  <div class="space-y-2">
    <!-- label -->
    <FormLabel
      v-if="label"
      :input-id="inputId"
      :label="label"
      :required="required"
      class="block"
    />

    <!-- main input element -->
    <select
      :id="inputId"
      v-model="model"
      :name="name"
      :required="required"
      :disabled="disabled"
      :class="[
        'field-control block w-full pr-8',
        error ? 'field-control-error' : '',
      ]"
      @change="onChange"
    >
      <option
        v-if="addEmptyOption"
        :value="null"
      >
        {{ emptyOption ?? $t('form.select.chooseOption') }}
      </option>
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>

    <FormMessage
      :error="error"
      :hint="hint"
    />
  </div>
</template>

<script setup lang="ts">
import _ from 'lodash'
import type { SelectOption } from '~/types/common'

const props = withDefaults(defineProps<{
  options: SelectOption[]
  name: string
  label?: string
  id?: string
  hint?: string
  error?: string | null
  required?: boolean
  disabled?: boolean
  addEmptyOption?: boolean
  emptyOption?: string
}>(), {
  required: false,
  disabled: false,
  addEmptyOption: false,
})

const emit = defineEmits<{
  (e: 'change', value: null | string | number): void
}>()

const model = defineModel<null | string | number>({ default: null, required: false })
const inputId = computed<string>(() => props.id || _.kebabCase(props.name))

function onChange(event: Event): void {
  const target = event.target as HTMLSelectElement
  emit('change', target.value)
}
</script>
