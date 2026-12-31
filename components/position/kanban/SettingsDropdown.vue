<template>
  <CommonDropdown>
    <template #button="{ open }">
      <CommonButton
        v-tooltip="$t('page.position.detail.candidates.kanban.settings')"
        variant="secondary"
        :icon="Cog6ToothIcon"
        :disabled="disabled"
        @click="open"
      />
    </template>

    <template #list="{ close }">
      <div
        class="floating-panel w-44 divide-y divide-strong focus:outline-hidden"
        role="menu"
        tabindex="-1"
      >
        <div
          class="p-1 space-y-1"
          role="none"
        >
          <button
            type="button"
            class="flex min-h-11 w-full items-center gap-2 rounded-item px-2.5 py-2 text-left text-control text-muted hover:bg-raised hover:text-content lg:min-h-0"
            role="menuitem"
            tabindex="-1"
            @click="close(() => emit('createProcessStep'))"
          >
            <SquaresPlusIcon class="size-5 shrink-0" />
            {{ $t('modal.position.processStep.store.title') }}
          </button>
          <button
            type="button"
            class="flex min-h-11 w-full items-center gap-2 rounded-item px-2.5 py-2 text-left text-control text-muted hover:bg-raised hover:text-content lg:min-h-0"
            role="menuitem"
            tabindex="-1"
            @click="close(() => emit('setProcessStepOrder'))"
          >
            <ViewColumnsIcon class="size-5 shrink-0" />
            {{ $t('modal.position.processStep.setOrder.title') }}
          </button>
        </div>
      </div>
    </template>
  </CommonDropdown>
</template>

<script setup lang="ts">
import { SquaresPlusIcon, ViewColumnsIcon, Cog6ToothIcon } from '@heroicons/vue/24/outline'

defineProps<{
  disabled: boolean
}>()

const emit = defineEmits<{
  (e: 'createProcessStep' | 'setProcessStepOrder'): void
}>()
</script>
