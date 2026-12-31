<template>
  <div class="flex items-start">
    <label
      :for="inputId"
      class="touch-target relative inline-flex cursor-pointer items-center justify-center"
    >
      <input
        :id="inputId"
        v-model="model"
        :name="name"
        :disabled="disabled"
        :required="required"
        type="checkbox"
        class="sr-only peer"
        @change="onChange"
      >
      <span class="relative h-6 w-11 rounded-full border border-field bg-canvas after:absolute after:start-0.75 after:top-0.75 after:size-4 after:rounded-full after:bg-muted after:transition-all after:content-[''] peer-checked:border-accent peer-checked:bg-accent peer-checked:after:translate-x-5 peer-checked:after:bg-canvas peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent peer-disabled:cursor-not-allowed peer-disabled:opacity-60 rtl:peer-checked:after:-translate-x-5" />
    </label>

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
  (e: 'change', value: boolean, event: Event): void
}>()

const model = defineModel<boolean>({ default: false, required: false })
const inputId = computed<string>(() => props.id || _.kebabCase(props.name))

function onChange(event: Event): void {
  const target = event.target as HTMLInputElement
  emit('change', target.checked, event)
}
</script>
