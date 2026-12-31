<template>
  <div :class="['rounded-control border px-3 py-2.5', colors.container]">
    <div class="flex">
      <div
        v-if="icon"
        class="shrink-0"
      >
        <component
          :is="icon"
          :class="['mt-0.5 size-4', colors.text]"
        />
      </div>
      <div :class="['min-w-0 space-y-1', icon ? 'ml-2.5' : '']">
        <!-- alert title -->
        <h3
          v-if="title"
          :class="['text-sm font-medium', colors.text]"
        >
          {{ title }}
        </h3>

        <!-- alert description -->
        <div
          v-if="$slots['description']"
          class="text-control text-content"
        >
          <slot name="description" />
        </div>

        <!-- alert actions -->
        <div
          v-if="actions.length > 0"
          class="flex pt-1 space-x-2"
        >
          <button
            v-for="(action, index) in actions"
            :key="index"
            type="button"
            :class="['touch-target rounded-control px-2.5 py-1 text-control font-medium', colors.button]"
            @click="triggerAction(action)"
          >
            <CommonLoader v-if="action.loading" />
            <span v-else>
              {{ translate(action.label) }}
            </span>
          </button>
        </div>
      </div>

      <div
        v-if="! static"
        class="ml-auto pl-3"
      >
        <div class="-my-3 -mr-2 flex lg:-my-0.5 lg:-mr-1">
          <button
            type="button"
            class="touch-target inline-flex items-center justify-center rounded-item p-1 text-muted hover:bg-raised hover:text-content"
            :aria-label="$t('common.action.close')"
            @click="remove"
          >
            <XMarkIcon class="size-4" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  InformationCircleIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'
import type { AnyComponent } from '~/types/common'
import type { AlertVariant, AlertAction } from '~/types/components/common/alert.types'

const props = withDefaults(defineProps<{
  title?: string
  variant?: AlertVariant
  static?: boolean
  actions?: AlertAction[]
}>(), {
  variant: 'info',
  static: false,
  actions: () => [],
})

const emit = defineEmits<{
  (e: 'remove'): void
}>()

const icon = computed<AnyComponent | null>(() => ({
  success: CheckCircleIcon,
  info: InformationCircleIcon,
  warning: ExclamationTriangleIcon,
  danger: XCircleIcon,
  secondary: null,
}[props.variant]))

const colors = computed<Record<string, string>>(() => ({
  success: {
    container: 'border-success/30 bg-success/10',
    text: 'text-success',
    button: 'bg-success/15 text-success hover:bg-success/25',
  },
  info: {
    container: 'border-info/30 bg-info/10',
    text: 'text-info',
    button: 'bg-info/15 text-info hover:bg-info/25',
  },
  warning: {
    container: 'border-warning/30 bg-warning/10',
    text: 'text-warning',
    button: 'bg-warning/15 text-warning hover:bg-warning/25',
  },
  danger: {
    container: 'border-danger/30 bg-danger/10',
    text: 'text-danger',
    button: 'bg-danger/15 text-danger hover:bg-danger/25',
  },
  secondary: {
    container: 'border-strong bg-surface',
    text: 'text-muted',
    button: 'bg-raised text-content hover:bg-strong',
  },
}[props.variant]))

const isLoading = computed<boolean>(() => {
  return props.actions.some(action => action.loading)
})

function remove(): void {
  if (props.static) {
    return
  }

  emit('remove')
}

async function triggerAction(action: AlertAction): Promise<void> {
  // user cannot trigger any action when
  // other action is loading
  if (isLoading.value) {
    return
  }

  await action.handler()
}
</script>
