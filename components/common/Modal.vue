<template>
  <TransitionRoot
    appear
    :show="open"
    as="div"
    @after-enter="emit('shown')"
    @after-leave="emit('hidden')"
    @before-enter="emit('show')"
    @before-leave="emit('hide')"
  >
    <Dialog
      as="div"
      class="relative z-[100]"
      @close="emit('close')"
    >
      <!-- modal backdrop -->
      <TransitionChild
        as="template"
        enter="duration-300 ease-out"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="duration-200 ease-in"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div class="fixed inset-0 bg-scrim/70 backdrop-blur-xs" />
      </TransitionChild>

      <!-- modal content -->
      <div class="fixed inset-0 overflow-y-auto">
        <div class="flex min-h-full items-center justify-center p-3 text-center lg:p-4">
          <TransitionChild
            as="template"
            enter="duration-300 ease-out"
            enter-from="opacity-0 scale-95"
            enter-to="opacity-100 scale-100"
            leave="duration-200 ease-in"
            leave-from="opacity-100 scale-100"
            leave-to="opacity-0 scale-95"
          >
            <DialogPanel
              :class="['w-full transform divide-y divide-strong rounded-dialog border border-strong text-left align-middle text-content shadow-dialog transition-all', dialogClass, isCompact ? 'bg-overlay' : 'bg-panel', {
                'max-w-sm': width === 'sm',
                'max-w-md': width === 'md',
                'max-w-xl': width === 'xl',
                'max-w-2xl': width === '2xl',
                'max-w-3xl': width === '3xl',
              }]"
            >
              <!-- modal title -->
              <DialogTitle
                as="h3"
                class="flex items-center gap-2 px-4 py-3.5 text-base font-semibold text-content"
              >
                <component
                  :is="titleIcon"
                  v-if="titleIcon"
                  class="size-4.5 shrink-0 text-muted"
                />
                <span class="min-w-0 flex-1 break-words">
                  {{ title }}
                </span>
                <slot name="title-actions" />
                <button
                  v-if="! hideCloseButton"
                  type="button"
                  class="touch-target -my-2 -mr-1.5 flex size-8 shrink-0 items-center justify-center rounded-control text-muted hover:bg-raised hover:text-content"
                  :aria-label="$t('common.action.close')"
                  @click="emit('close')"
                >
                  <XMarkIcon class="size-5" />
                </button>
              </DialogTitle>

              <!-- body and foot together if needed -->
              <template v-if="$slots.content">
                <slot name="content" />
              </template>

              <template v-else>
                <!-- modal body -->
                <div class="p-4">
                  <slot name="body" />
                </div>

                <!-- modal footer -->
                <div
                  v-if="$slots.foot"
                  class="p-4"
                >
                  <slot name="foot" />
                </div>
              </template>
            </DialogPanel>
          </TransitionChild>
        </div>
      </div>
    </Dialog>
  </TransitionRoot>
</template>

<script setup lang="ts">
import {
  TransitionRoot,
  TransitionChild,
  Dialog,
  DialogPanel,
  DialogTitle,
} from '@headlessui/vue'
import { XMarkIcon } from '@heroicons/vue/24/outline'
import type { AnyComponent } from '~/types/common'

const props = withDefaults(defineProps<{
  title: string
  open: boolean
  titleIcon?: AnyComponent
  width?: 'sm' | 'md' | 'xl' | '2xl' | '3xl' | 'full'
  hideCloseButton?: boolean
  dialogClass?: string
}>(), {
  width: 'md',
  hideCloseButton: false,
})

const emit = defineEmits<{
  (e: 'shown' | 'show' | 'hidden' | 'hide' | 'close'): void
}>()

const isCompact = computed<boolean>(() => ['sm', 'md'].includes(props.width))
</script>
