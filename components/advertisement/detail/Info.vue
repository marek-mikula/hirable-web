<template>
  <div class="space-y-3 lg:space-y-4">
    <div class="overflow-hidden bg-white shadow-xs rounded-md border border-gray-200">
      <dl class="divide-y divide-gray-200">
        <div class="p-3 flex items-center space-x-2 bg-gray-100">
          <h2 class="flex-1 min-w-0 truncate font-semibold text-gray-900">
            {{ $t('model.advertisement.sections.info') }}
          </h2>
          <AdvertisementActions
            class="shrink-0"
            :advertisement="advertisement"
            :position="position"
            @edit="emit('edit', $event)"
            @update="emit('update', $event)"
            @delete="emit('delete', $event)"
          />
        </div>
        <div class="p-3 sm:grid sm:grid-cols-3 sm:gap-3">
          <dt class="text-sm font-medium text-gray-900">
            {{ $t('model.advertisement.title') }}
          </dt>
          <dd class="mt-2 text-sm text-gray-700 sm:col-span-2 sm:mt-0">
            {{ advertisement.title }}
          </dd>
        </div>
        <div class="p-3 sm:grid sm:grid-cols-3 sm:gap-3">
          <dt class="text-sm font-medium text-gray-900">
            {{ $t('model.advertisement.position') }}
          </dt>
          <dd class="mt-2 text-sm text-gray-700 sm:col-span-2 sm:mt-0">
            {{ position.name }}
          </dd>
        </div>
        <div class="p-3 sm:grid sm:grid-cols-3 sm:gap-3">
          <dt class="text-sm font-medium text-gray-900">
            {{ $t('model.common.state') }}
          </dt>
          <dd class="mt-2 text-sm text-gray-700 sm:col-span-2 sm:mt-0">
            <AdvertisementState :advertisement="advertisement" />
          </dd>
        </div>
        <div class="p-3 sm:grid sm:grid-cols-3 sm:gap-3">
          <dt class="text-sm font-medium text-gray-900">
            {{ $t('model.advertisement.validity') }}
          </dt>
          <dd class="mt-2 text-sm text-gray-700 sm:col-span-2 sm:mt-0">
            <AdvertisementValidityRange :validity="advertisement" />
          </dd>
        </div>
        <div class="p-3 sm:grid sm:grid-cols-3 sm:gap-3">
          <dt class="text-sm font-medium text-gray-900">
            {{ $t('model.advertisement.shareSalary') }}
          </dt>
          <dd class="mt-2 text-sm text-gray-700 sm:col-span-2 sm:mt-0">
            {{ getShareLabel(advertisement.shareSalary, position.shareSalary) }}
          </dd>
        </div>
        <div class="p-3 sm:grid sm:grid-cols-3 sm:gap-3">
          <dt class="text-sm font-medium text-gray-900">
            {{ $t('model.advertisement.shareContact') }}
          </dt>
          <dd class="mt-2 text-sm text-gray-700 sm:col-span-2 sm:mt-0">
            {{ getShareLabel(advertisement.shareContact, position.shareContact) }}
          </dd>
        </div>
        <div class="p-3 sm:grid sm:grid-cols-3 sm:gap-3">
          <dt class="text-sm font-medium text-gray-900">
            {{ $t('model.common.createdBy') }}
          </dt>
          <dd class="mt-2 text-sm text-gray-700 sm:col-span-2 sm:mt-0">
            {{ advertisement.user?.fullName ?? '-' }}, {{ $formatter.datetime(advertisement.createdAt) }}
          </dd>
        </div>
        <div class="p-3 sm:grid sm:grid-cols-3 sm:gap-3">
          <dt class="text-sm font-medium text-gray-900">
            {{ $t('model.common.updatedAt') }}
          </dt>
          <dd class="mt-2 text-sm text-gray-700 sm:col-span-2 sm:mt-0">
            {{ $formatter.datetime(advertisement.updatedAt) }}
          </dd>
        </div>
      </dl>
    </div>

    <div class="overflow-hidden bg-white shadow-xs rounded-md border border-gray-200">
      <div class="p-3 bg-gray-100 border-b border-gray-200">
        <h2 class="font-semibold text-gray-900">
          {{ $t('model.advertisement.content') }}
        </h2>
      </div>
      <CommonRichText
        class="p-3 text-sm text-gray-700"
        :html="advertisement.content"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { Advertisement, AdvertisementShow, PositionShow } from '~/repositories/resources'

defineProps<{
  advertisement: AdvertisementShow
  position: PositionShow
}>()

const emit = defineEmits<{
  (e: 'edit' | 'delete', advertisement: Advertisement): void
  (e: 'update', advertisement: AdvertisementShow): void
}>()

const { t } = useI18n()

function getShareLabel(value: boolean | null, positionValue: boolean): string {
  const label = t((value ?? positionValue) ? 'common.boolean.yes' : 'common.boolean.no')

  return value === null ? t('model.advertisement.inheritedValue', { value: label }) : label
}
</script>
