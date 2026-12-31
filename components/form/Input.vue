<template>
  <div class="space-y-2">
    <!-- label -->
    <FormLabel
      v-if="label"
      :input-id="inputId"
      :label="label"
      :required="required"
      :help="help"
      class="block"
    />

    <div class="space-x-2 flex items-center">
      <div :class="[icon ? 'relative' : '', 'flex-1 min-w-0']">
        <!-- icon -->
        <div
          v-if="icon"
          class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"
        >
          <component
            :is="icon"
            :class="['text-subtle', compact ? 'size-4' : 'size-4.5']"
          />
        </div>

        <!-- main input element -->
        <input
          :id="inputId"
          v-model="model"
          :type="type"
          :name="name"
          :placeholder="placeholder"
          :autocomplete="autocomplete"
          :minlength="minlength"
          :maxlength="maxlength"
          :min="min"
          :max="max"
          :step="step"
          :required="required"
          :disabled="disabled"
          :class="[
            'field-control block w-full',
            error ? 'field-control-error' : '',
            icon ? 'pl-9' : '',
            compact ? 'field-control-sm' : '',
          ]"
          @change="onChange"
          @input="onInput"
        >
      </div>

      <slot name="after" />
    </div>

    <FormMessage
      :error="error"
      :hint="hint"
    />
  </div>
</template>

<script setup lang="ts">
import _ from 'lodash'
import type { AnyComponent } from '~/types/common'
import type { TooltipBinding } from '~/types/directives/tooltip.types'

const props = withDefaults(defineProps<{
  name: string
  type?: 'color'
    | 'date'
    | 'datetime-local'
    | 'email'
    | 'month'
    | 'number'
    | 'password'
    | 'reset'
    | 'search'
    | 'tel'
    | 'text'
    | 'time'
    | 'url'
    | 'week'
  label?: string
  id?: string
  autocomplete?: string
  maxlength?: number
  minlength?: number
  min?: number | string
  max?: number | string
  step?: number
  placeholder?: string
  hint?: string
  compact?: boolean
  help?: TooltipBinding
  error?: string | null
  required?: boolean
  disabled?: boolean
  icon?: AnyComponent
}>(), {
  type: 'text',
  autocomplete: 'none', // turn off autocomplete
  required: false,
  disabled: false,
})

const emit = defineEmits<{
  (e: 'change' | 'input', value: string | number | null, event: Event): void
}>()

const model = defineModel<string | number | null>({
  default: null,
  required: false,
  set(value) {
    return value === '' ? null : value
  },
})
const inputId = computed<string>(() => props.id || _.kebabCase(props.name))

function onChange(event: Event): void {
  emit('change', model.value, event)
}

function onInput(event: Event): void {
  emit('input', model.value, event)
}
</script>
