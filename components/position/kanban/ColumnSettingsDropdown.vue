<template>
  <CommonDropdown>
    <template #button="{ open }">
      <CommonButton
        v-tooltip="$t('page.position.detail.candidates.kanban.columnSettings')"
        variant="blank"
        :size="1"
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
            @click="close(() => emit('updateProcessStep'))"
          >
            <PencilIcon class="size-5 shrink-0" />
            {{ $t('modal.position.processStep.update.title') }}
          </button>
          <button
            v-if="!kanbanStep.step.isFixed"
            type="button"
            class="flex min-h-11 w-full items-center gap-2 rounded-item px-2.5 py-2 text-left text-control text-muted hover:bg-raised hover:text-content lg:min-h-0"
            role="menuitem"
            tabindex="-1"
            @click="close(() => emit('deleteProcessStep'))"
          >
            <TrashIcon class="size-5 shrink-0" />
            {{ $t('modal.position.processStep.delete.title') }}
          </button>
        </div>
      </div>
    </template>
  </CommonDropdown>
</template>

<script setup lang="ts">
import { TrashIcon, Cog6ToothIcon, PencilIcon } from '@heroicons/vue/24/outline'
import type { KanbanStep } from '~/types/components/position/kanban/table.types'

defineProps<{
  kanbanStep: KanbanStep
  disabled: boolean
}>()

const emit = defineEmits<{
  (e: 'deleteProcessStep' | 'updateProcessStep'): void
}>()
</script>
