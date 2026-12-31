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

    <div>
      <div class="flex">
        <button
          type="button"
          :class="[
            'field-control -mr-px shrink-0 whitespace-nowrap rounded-r-none font-medium not-disabled:hover:bg-raised',
            error ? 'field-control-error' : '',
          ]"
          :disabled="disabled"
          @click="onClick"
        >
          {{ $t('form.fileUpload.select') }}
        </button>

        <p
          :class="[
            'field-control flex grow items-center justify-between overflow-hidden rounded-l-none',
            error ? 'field-control-error' : '',
          ]"
        >
          <span
            v-if="model"
            class="truncate"
          >
            {{ model.name }}
          </span>
          <span
            v-if="model"
            class="flex items-center"
          >
            <span class="ml-3 whitespace-nowrap text-subtle">
              {{ formatBytes(model.size) }}
            </span>
            <button
              v-tooltip="$t('common.action.remove')"
              type="button"
              class="touch-target -my-3 ml-1.5 flex shrink-0 items-center justify-center text-muted hover:text-content lg:my-0 lg:ml-3"
              @click="removeFile"
            >
              <XMarkIcon class="size-4" />
            </button>
          </span>
        </p>
      </div>

      <input
        :id="inputId"
        ref="input"
        :name="name"
        :required="required"
        :disabled="disabled"
        :accept="accept"
        type="file"
        class="sr-only"
        @change="onChange"
      >
    </div>

    <FormMessage
      :error="error"
      :hint="hint"
    />
  </div>
</template>

<script setup lang="ts">
import _ from 'lodash'
import { XMarkIcon } from '@heroicons/vue/24/outline'

const props = withDefaults(defineProps<{
  name: string
  id?: string
  label?: string
  hint?: string
  error?: string | null
  required?: boolean
  disabled?: boolean
  maxSize?: number // max size in bytes
  accept?: string
  formats?: string[]
}>(), {
  required: false,
  disabled: false,
  formats: () => [],
})

const emit = defineEmits<{
  (e: 'change', value: File | null): void
}>()

const toaster = useToaster()

const input = ref<HTMLInputElement | null>(null)

const model = defineModel<File | null>({ default: null, required: false })
const inputId = computed<string>(() => props.id || _.kebabCase(props.name))

function removeFile(): void {
  model.value = null
  input.value!.value = ''
  emit('change', null)
}

function onClick(): void {
  if (props.disabled) {
    return
  }

  input.value!.click()
}

async function onChange(e: Event): Promise<void> {
  const target = e.target as HTMLInputElement
  const file = target.files![0] || null

  // user selected no file
  if (!file) {
    removeFile()

    return
  }

  if (props.maxSize && props.maxSize < file.size) {
    await toaster.error({
      title: {
        key: 'toast.common.fileUpload.fileTooBig', values: {
          name: file.name,
          max: formatBytes(props.maxSize),
        },
      },
    })

    removeFile()

    return
  }

  model.value = file
  emit('change', file)
}
</script>
