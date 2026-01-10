<template>
  <label
    v-if="label"
    :for="inputId"
    class="text-sm font-medium text-gray-900"
  >
    <span class="inline-flex items-center space-x-1">
      <span>
        {{ label }}
      </span>
      <QuestionMarkCircleIcon
        v-if="help"
        v-tooltip="help"
        class="size-5"
      />
      <span
        v-if="required"
        v-tooltip="$t('form.required')"
        class="font-bold text-red-500"
      >*</span>
    </span>
  </label>
</template>

<script lang="ts" setup>
import { QuestionMarkCircleIcon } from '@heroicons/vue/24/outline'
import type { TooltipBinding } from '~/types/directives/tooltip.types'

withDefaults(defineProps<{
  label: string
  required?: boolean
  inputId?: string
  help?: TooltipBinding
}>(), {
  required: false,
})
</script>
