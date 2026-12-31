<template>
  <div
    ref="toaster"
    class="pointer-events-auto floating-panel relative w-full max-w-90 overflow-hidden"
  >
    <!-- toaster progress -->
    <div
      v-if="showTimer"
      :class="[
        'absolute left-0 bottom-0 right-0 h-0.5 rounded-full',
        progressColor,
      ]"
      :style="progressStyle"
    />

    <div class="px-3.5 py-3">
      <div class="flex items-start">
        <component
          :is="icon"
          :class="['size-5 shrink-0', color]"
        />

        <!-- eslint-disable vue/no-v-html -- HTML toasts render only trusted translations (html option) -->
        <div
          v-if="html"
          class="ml-2.5 w-0 flex-1"
        >
          <p
            class="text-sm font-medium text-content"
            v-html="translate(title)"
          />
          <p
            v-if="message"
            class="mt-0.5 text-control text-muted"
            v-html="translate(message)"
          />
        </div>
        <!-- eslint-enable vue/no-v-html -->

        <div
          v-else
          class="ml-2.5 w-0 flex-1"
        >
          <p class="text-sm font-medium text-content">
            {{ translate(title) }}
          </p>
          <p
            v-if="message"
            class="mt-0.5 text-control text-muted"
          >
            {{ translate(message) }}
          </p>
        </div>

        <!-- closable button -->
        <div
          v-if="closable"
          class="-my-2.5 -mr-2 ml-2 flex shrink-0 lg:-my-0.5 lg:-mr-1"
        >
          <button
            type="button"
            class="touch-target inline-flex items-center justify-center rounded-item p-1 text-muted hover:bg-raised hover:text-content"
            :aria-label="$t('common.action.close')"
            @click="close"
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
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'
import type { NinjaToasterState } from '@cssninja/nuxt-toaster'
import type { AnyComponent, Translation } from '~/types/common'
import type { ToastVariant } from '~/types/components/common/toast.types'

const props = withDefaults(defineProps<{
  title: Translation
  variant: ToastVariant
  message?: Translation
  closable?: boolean
  showTimer?: boolean
  html?: boolean
}>(), {
  closable: true,
  showTimer: false,
  html: false,
})

const { close } = useNinjaToasterState() as NinjaToasterState
const { percent } = useNinjaToasterProgress()

const toaster = ref<HTMLElement | null>(null)

const icon = computed<AnyComponent>(() => ({
  success: CheckCircleIcon,
  info: InformationCircleIcon,
  warning: ExclamationTriangleIcon,
  danger: ExclamationCircleIcon,
}[props.variant]))
const color = computed<string>(() => ({
  success: 'text-success',
  info: 'text-info',
  warning: 'text-warning',
  danger: 'text-danger',
}[props.variant]))
const progressColor = computed<string>(() => ({
  success: 'bg-success',
  info: 'bg-info',
  warning: 'bg-warning',
  danger: 'bg-danger',
}[props.variant]))
const progressStyle = computed(() => props.showTimer ? `width: ${(1 - percent.value) * 100}%; transition: width 0.1s linear;` : '')

onMounted(() => {
  // remove tabIndex from parent not when toaster appears,
  // otherwise user can focus weird empty box
  toaster.value?.parentElement?.removeAttribute('tabIndex')
})
</script>
