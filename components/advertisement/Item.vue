<template>
  <li class="p-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
    <div class="flex-1 min-w-0 space-y-1">
      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          class="truncate text-sm font-semibold text-gray-900 hover:text-primary-600"
          @click="emit('show', advertisement)"
        >
          {{ advertisement.title }}
        </button>
        <PhotoIcon
          v-if="advertisement.image"
          v-tooltip="$t('model.advertisement.hasImage')"
          class="size-4 shrink-0 text-gray-400"
        />
        <AdvertisementState :advertisement="advertisement" />
      </div>
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
        <span class="inline-flex items-center gap-1">
          <CalendarDaysIcon class="size-4 shrink-0" />
          <AdvertisementValidityRange :validity="advertisement" />
        </span>
        <span
          v-tooltip="$t('model.advertisement.publications')"
          class="inline-flex items-center gap-1"
        >
          <MegaphoneIcon class="size-4 shrink-0" />
          {{ advertisement.publications.length }}
        </span>
        <span class="inline-flex items-center gap-1">
          <UserIcon class="size-4 shrink-0" />
          {{ advertisement.user?.fullName ?? '-' }}, {{ formatter.datetime(advertisement.createdAt) }}
        </span>
      </p>
    </div>
    <AdvertisementActions
      class="shrink-0"
      :advertisement="advertisement"
      :position="position"
      @show="emit('show', $event)"
      @edit="emit('edit', $event)"
      @update="emit('update', $event)"
      @delete="emit('delete', $event)"
    />
  </li>
</template>

<script setup lang="ts">
import { CalendarDaysIcon, MegaphoneIcon, PhotoIcon, UserIcon } from '@heroicons/vue/24/outline'
import type { AdvertisementShow, PositionShow } from '~/repositories/resources'

defineProps<{
  advertisement: AdvertisementShow
  position: PositionShow
}>()

const emit = defineEmits<{
  (e: 'show' | 'edit' | 'update' | 'delete', advertisement: AdvertisementShow): void
}>()

const formatter = useFormatter()
</script>
