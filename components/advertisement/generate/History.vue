<template>
  <div class="space-y-2">
    <h3 class="text-sm font-medium text-gray-900">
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
            'w-full rounded-md px-3 py-2 text-left text-sm ring-1 ring-inset disabled:cursor-not-allowed',
            versionIndex === index ? 'bg-primary-50 ring-primary-300' : 'bg-white ring-gray-200 hover:bg-gray-50',
          ]"
          :disabled="disabled"
          @click="index = versionIndex"
        >
          <span class="block font-medium text-gray-900">
            {{ $t('modal.advertisement.generate.version', { number: versionIndex + 1 }) }}
          </span>
          <span class="block text-gray-500 line-clamp-2 break-words">
            {{ getAdvertisementVersionLabel(version, t) }}
          </span>
          <span
            v-if="version.user"
            class="block text-xs text-gray-400"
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
