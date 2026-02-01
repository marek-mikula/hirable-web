<template>
  <div>
    <DataGridTable
      :identifier="GRID.ADVERTISEMENT"
      :callee="getAdvertisements"
      :clicker="getAdvertisementLink"
    >
      <template #titleSlot="{ item }">
        <span class="inline-flex items-center gap-1">
          {{ item.title }}
          <PhotoIcon
            v-if="item.hasImage"
            v-tooltip="$t('model.advertisement.hasImage')"
            class="size-4 shrink-0 text-gray-400"
          />
        </span>
      </template>

      <template #positionSlot="{ item }">
        {{ item.position.name }}
      </template>

      <template #stateSlot="{ item }">
        <AdvertisementState :advertisement="item" />
      </template>

      <template #validFromSlot="{ item }">
        {{ item.validFrom ? $formatter.date(item.validFrom) : $t('model.advertisement.validFromEmpty') }}
      </template>

      <template #validToSlot="{ item }">
        {{ item.validTo ? $formatter.date(item.validTo) : $t('model.advertisement.validToEmpty') }}
      </template>

      <template #publicationsSlot="{ item }">
        <AdvertisementPublicationBadges
          :publications="item.publications"
          :advertisement-validity="item"
        />
      </template>

      <template #userSlot="{ item }">
        {{ item.user?.fullName ?? '-' }}
      </template>

      <template #createdAtSlot="{ item }">
        {{ $formatter.datetime(item.createdAt) }}
      </template>
    </DataGridTable>

    <ClientOnly>
      <teleport to="#page-title">
        <LayoutPageTitle
          :title="$t('page.advertisement.title')"
          :icon="MegaphoneIcon"
        />
      </teleport>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { MegaphoneIcon, PhotoIcon } from '@heroicons/vue/24/outline'
import type { RouteLocationRaw } from 'vue-router'
import type { AdvertisementList } from '~/repositories/resources'
import type { GridQueryString } from '~/types/components/dataGrid/table.types'
import { GRID, POSITION_STATE } from '~/types/enums'

definePageMeta({
  layout: 'app',
  middleware: 'auth',
})

const { t } = useI18n()
const api = useApi()
const policy = usePolicy()

if (!policy.advertisement.overview()) {
  throw createError({ status: 403, fatal: true })
}

useHead({
  title: () => t('page.advertisement.title'),
})

async function getAdvertisements(query: GridQueryString) {
  return (await api.advertisement.overview(query))._data!.data.advertisements
}

function getAdvertisementLink(advertisement: AdvertisementList): RouteLocationRaw | undefined {
  if (advertisement.position.state !== POSITION_STATE.OPENED) {
    return undefined
  }

  return `/positions/${advertisement.positionId}/advertisements/${advertisement.id}`
}
</script>
