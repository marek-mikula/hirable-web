<template>
  <div class="relative flex items-start">
    <div class="flex h-6 items-center">
      <!-- main input element -->
      <input
        :id="inputId"
        v-model="model"
        :name="name"
        :required="required"
        :disabled="disabled"
        type="checkbox"
        :class="[
          'relative size-4 rounded-sm text-accent before:absolute before:-inset-3.5 focus:ring-0 focus:ring-offset-0 disabled:cursor-not-allowed disabled:border-strong lg:before:hidden',
          error ? 'border-danger' : 'border-field',
        ]"
        @click="onChange"
      >
    </div>

    <div
      v-if="label || error || hint"
      class="ml-2 space-y-1"
    >
      <!-- label -->
      <FormLabel
        v-if="label"
        :input-id="inputId"
        :label="label"
        :required="required"
      />

      <FormMessage
        :error="error"
        :hint="hint"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import _ from 'lodash'

const props = withDefaults(defineProps<{
  name: string
  label?: string
  id?: string
  hint?: string
  error?: string | null
  required?: boolean
  disabled?: boolean
}>(), {
  required: false,
  disabled: false,
})

const emit = defineEmits<{
  (e: 'change', value: boolean, event: MouseEvent): void
}>()

const model = defineModel<boolean>({ default: false, required: false })
const inputId = computed<string>(() => props.id || _.kebabCase(props.name))

function onChange(event: MouseEvent): void {
  const target = event.target as HTMLInputElement
  emit('change', target.checked, event)
}
</script>
