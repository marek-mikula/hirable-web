<template>
  <div>
    <DataGridTable
      ref="dataGrid"
      :identifier="GRID.POSITION_ADVERTISEMENT"
      :callee="getAdvertisements"
      :clicker="onRowClick"
    >
      <template #actions>
        <CommonButton
          v-if="policy.advertisement.store(position)"
          variant="primary"
          :icon="PlusIcon"
          :label="$t('page.position.detail.advertisements.create')"
          @click="navigateTo(`/positions/${position.id}/advertisements/create`)"
        />
      </template>

      <template #titleSlot="{ item }">
        <span class="inline-flex items-center gap-1.5">
          {{ item.title }}
          <PhotoIcon
            v-if="item.hasImage"
            v-tooltip="$t('model.advertisement.hasImage')"
            class="size-4 shrink-0 text-gray-400"
          />
        </span>
      </template>

      <template #actionsSlot="{ item }">
        <AdvertisementActions
          :advertisement="item"
          :position="position"
          @edit="edit"
          @update="refresh"
          @delete="refresh"
        />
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

    <AdvertisementDetailModal
      ref="detailModal"
      :position="position"
      @edit="edit"
      @update="refresh"
      @delete="refresh"
    />
  </div>
</template>

<script lang="ts" setup>
import { PhotoIcon, PlusIcon } from '@heroicons/vue/24/outline'
import type { Advertisement, AdvertisementList, PositionShow } from '~/repositories/resources'
import type { DataGridTableExpose, GridQueryString } from '~/types/components/dataGrid/table.types'
import type { AdvertisementDetailModalExpose } from '~/types/components/advertisement/detailModal.types'
import { GRID } from '~/types/enums'

const props = defineProps<{
  position: PositionShow
}>()

const { t } = useI18n()
const api = useApi()
const policy = usePolicy()

useHead({
  title: () => t('page.position.detail.tabs.advertisements'),
})

const dataGrid = useTemplateRef<DataGridTableExpose>('dataGrid')
const detailModal = useTemplateRef<AdvertisementDetailModalExpose>('detailModal')

async function getAdvertisements(query: GridQueryString) {
  return (await api.advertisement.index(props.position.id, query))._data!.data.advertisements
}

function onRowClick(advertisement: AdvertisementList): void {
  detailModal.value?.open(advertisement)
}

async function edit(advertisement: Advertisement): Promise<void> {
  await navigateTo(`/positions/${props.position.id}/advertisements/${advertisement.id}/edit`)
}

async function refresh(): Promise<void> {
  await dataGrid.value?.refresh()
}
</script>
