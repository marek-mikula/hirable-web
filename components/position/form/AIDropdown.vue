<template>
  <CommonDropdown>
    <template #button="{ open }">
      <CommonButton
        v-tooltip="$t('common.ai.functions')"
        variant="secondary"
        :icon="SparklesIcon"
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
            @click="close(() => emit('fillFromPrompt'))"
          >
            <PencilIcon class="size-5 shrink-0" />
            {{ $t('page.position.create.fillFromPrompt') }}
          </button>
          <button
            type="button"
            class="flex min-h-11 w-full items-center gap-2 rounded-item px-2.5 py-2 text-left text-control text-muted hover:bg-raised hover:text-content lg:min-h-0"
            role="menuitem"
            tabindex="-1"
            @click="close(() => emit('fillFromFile'))"
          >
            <DocumentIcon class="size-5 shrink-0" />
            {{ $t('page.position.create.fillFromFile') }}
          </button>
        </div>
      </div>
    </template>
  </CommonDropdown>
</template>

<script setup lang="ts">
import { PencilIcon, DocumentIcon, SparklesIcon } from '@heroicons/vue/24/outline'

const emit = defineEmits<{
  (e: 'fillFromPrompt' | 'fillFromFile'): void
}>()
</script>
