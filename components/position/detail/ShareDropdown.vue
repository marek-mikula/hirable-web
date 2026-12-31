<template>
  <CommonDropdown>
    <template #button="{ open }">
      <CommonButton
        v-tooltip="$t('common.action.share')"
        variant="secondary"
        :icon="ShareIcon"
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
            @click="close(() => copy(position.commonLink!))"
          >
            {{ $t('model.position.commonLink') }}
          </button>
          <button
            type="button"
            class="flex min-h-11 w-full items-center gap-2 rounded-item px-2.5 py-2 text-left text-control text-muted hover:bg-raised hover:text-content lg:min-h-0"
            role="menuitem"
            tabindex="-1"
            @click="close(() => copy(getDetailLink()))"
          >
            {{ $t('model.common.detailLink') }}
          </button>
        </div>
      </div>
    </template>
  </CommonDropdown>
</template>

<script setup lang="ts">
import { ShareIcon } from '@heroicons/vue/24/outline'
import type { PositionShow } from '~/repositories/resources'

const props = defineProps<{
  position: PositionShow
}>()

const toaster = useToaster()

function getDetailLink(): string {
  return `${window.location.protocol}://${window.location.host}/positions/${props.position.id}`
}

async function copy(link: string): Promise<void> {
  await navigator.clipboard.writeText(link)
  await toaster.success({ title: 'toast.common.copiedToClipboard' })
}
</script>
