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

    <!-- main textarea element -->
    <div class="relative">
      <textarea
        :id="inputId"
        v-model="model"
        :name="name"
        :placeholder="placeholder"
        :maxlength="maxlength"
        :required="required"
        :disabled="disabled"
        :class="[
          'field-control block w-full resize-none',
          error ? 'field-control-error' : '',
          height,
        ]"
        @change="onChange"
      />

      <div
        v-if="maxlength && ! hideCounter"
        class="absolute right-2 bottom-2 rounded-full bg-raised px-2 py-0.5 text-2xs font-medium text-muted"
      >
        {{ length }} / {{ maxlength }}
      </div>
    </div>

    <FormMessage
      :error="error"
      :hint="hint"
    />
  </div>
</template>

<script setup lang="ts">
import _ from 'lodash'

const props = withDefaults(defineProps<{
  name: string
  label?: string
  id?: string
  maxlength?: number
  placeholder?: string
  hint?: string
  error?: string | null
  height?: string
  required?: boolean
  disabled?: boolean
  hideCounter?: boolean
}>(), {
  height: 'h-36',
  required: false,
  disabled: false,
  hideCounter: false,
})

const emit = defineEmits<{
  (e: 'change', value: string | null, event: Event): void
}>()

const model = defineModel<string | null>({
  default: null,
  required: false,
  set(value) {
    return value === '' ? null : value
  },
})
const length = computed<number>(() => model.value ? model.value.length : 0)
const inputId = computed<string>(() => props.id || _.kebabCase(props.name))

function onChange(event: Event): void {
  emit('change', model.value, event)
}
</script>
