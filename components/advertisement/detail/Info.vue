<template>
  <div class="space-y-3 lg:space-y-4">
    <div class="overflow-hidden rounded-section border border-line bg-surface">
      <dl class="pb-3">
        <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
          <CommonSectionTitle
            class="flex-1"
            :title="$t('model.advertisement.sections.info')"
          />
          <AdvertisementActions
            class="shrink-0"
            :advertisement="advertisement"
            :position="position"
            @edit="emit('edit', $event)"
            @update="emit('update', $event)"
            @delete="emit('delete', $event)"
          />
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.advertisement.title') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ advertisement.title }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.advertisement.position') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.name }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.common.state') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <AdvertisementState :advertisement="advertisement" />
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.advertisement.validity') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <AdvertisementValidityRange :validity="advertisement" />
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.advertisement.shareSalary') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ getShareLabel(advertisement.shareSalary, position.shareSalary) }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.advertisement.shareContact') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ getShareLabel(advertisement.shareContact, position.shareContact) }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.common.createdBy') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ advertisement.user?.fullName ?? '-' }}, {{ $formatter.datetime(advertisement.createdAt) }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.common.updatedAt') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ $formatter.datetime(advertisement.updatedAt) }}
          </dd>
        </div>
      </dl>
    </div>

    <div class="overflow-hidden rounded-section border border-line bg-surface">
      <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
        <h2 class="text-section font-semibold text-content">
          {{ $t('model.advertisement.content') }}
        </h2>
      </div>
      <CommonRichText
        class="px-4.5 pt-1 pb-4 text-sm text-muted"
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
