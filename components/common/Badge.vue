<template>
  <span :class="['inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.25 py-0.75 text-xs font-medium', color]">
    <component
      :is="icon"
      v-if="icon"
      class="size-3.25 shrink-0"
    />
    {{ label }}
    <button
      v-if="removable"
      type="button"
      class="relative -mr-1 size-3.5 rounded-full hover:bg-raised"
      :aria-label="$t('common.action.remove')"
      @click="onClick"
    >
      <XMarkIcon class="size-3.5" />
      <span class="absolute -inset-3.75 lg:-inset-1" />
    </button>
  </span>
</template>

<script lang="ts" setup>
import type { AnyComponent } from '~/types/common'
import type { BadgeVariant } from '~/types/components/common/badge.types'
import { XMarkIcon } from '@heroicons/vue/24/outline'

const props = withDefaults(defineProps<{
  label: string
  variant: BadgeVariant
  icon?: AnyComponent
  removable?: boolean
}>(), {
  removable: false,
})

const emit = defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()

const color = computed<string>(() => ({
  success: 'bg-success/15 text-success',
  info: 'bg-info/15 text-info',
  warning: 'bg-warning/15 text-warning',
  danger: 'bg-danger/15 text-danger',
  secondary: 'bg-muted/15 text-muted',
}[props.variant]))

function onClick(e: MouseEvent): void {
  emit('click', e)
}
</script>
