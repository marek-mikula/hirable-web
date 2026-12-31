<template>
  <div class="space-y-2">
    <h3 class="text-sm font-medium text-content">
      {{ $t('modal.advertisement.generate.history') }}
    </h3>

    <ol class="space-y-1">
      <li
        v-for="(version, versionIndex) in versions"
        :key="versionIndex"
      >
        <button
          type="button"
          :class="[
            'w-full rounded-control px-3 py-2 border text-left text-sm disabled:cursor-not-allowed',
            versionIndex === index ? 'border-accent bg-accent-surface' : 'border-strong bg-surface hover:bg-raised',
          ]"
          :disabled="disabled"
          @click="index = versionIndex"
        >
          <span class="block font-medium text-content">
            {{ $t('modal.advertisement.generate.version', { number: versionIndex + 1 }) }}
          </span>
          <span class="block text-muted line-clamp-2 break-words">
            {{ getAdvertisementVersionLabel(version, t) }}
          </span>
          <span
            v-if="version.user"
            class="block text-xs text-subtle"
          >
            {{ version.user.fullName }}
          </span>
        </button>
      </li>
    </ol>
  </div>
</template>

<script setup lang="ts">
import type { GenerateModalVersion } from '~/types/components/advertisement/generateModal.types'
import { getAdvertisementVersionLabel } from '~/functions/advertisement'

defineProps<{
  versions: GenerateModalVersion[]
  disabled: boolean
}>()

const { t } = useI18n()

const index = defineModel<number>('index', { required: true })
</script>
