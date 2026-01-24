<template>
  <div class="overflow-hidden bg-white shadow-xs rounded-md border border-gray-200">
    <div class="p-3 flex items-center space-x-2 bg-gray-100">
      <h2 class="flex-1 min-w-0 truncate font-semibold text-gray-900">
        {{ $t('page.position.detail.tabs.advertisements') }}
      </h2>
      <CommonButton
        v-if="policy.advertisement.store(position)"
        variant="primary"
        :size="2"
        :icon="PlusIcon"
        :label="$t('page.position.detail.advertisements.create')"
        @click="navigateTo(`/positions/${position.id}/advertisements/create`)"
      />
    </div>

    <ul
      v-if="advertisements.length > 0"
      class="divide-y divide-gray-200"
    >
      <AdvertisementItem
        v-for="advertisement in advertisements"
        :key="advertisement.id"
        :advertisement="advertisement"
        :position="position"
        @show="detailModal?.open($event)"
        @edit="edit"
        @update="onUpdate"
        @delete="onDelete"
      />
    </ul>

    <div
      v-else
      class="p-6 flex flex-col items-center text-center space-y-1"
    >
      <MegaphoneIcon class="size-8 text-gray-400" />
      <p class="text-sm font-semibold text-gray-900">
        {{ $t('page.position.detail.advertisements.empty') }}
      </p>
      <p class="text-sm text-gray-500">
        {{ $t('page.position.detail.advertisements.emptyText') }}
      </p>
    </div>

    <AdvertisementDetailModal
      ref="detailModal"
      :position="position"
      @edit="edit"
      @update="onUpdate"
      @delete="onDelete"
    />
  </div>
</template>

<script lang="ts" setup>
import { MegaphoneIcon, PlusIcon } from '@heroicons/vue/24/outline'
import type { AdvertisementShow, PositionShow } from '~/repositories/resources'
import type { AdvertisementDetailModalExpose } from '~/types/components/advertisement/detailModal.types'

const props = defineProps<{
  position: PositionShow
}>()

const { t } = useI18n()
const api = useApi()
const policy = usePolicy()

const { data: advertisements } = await useRequiredAsyncData<AdvertisementShow[]>(
  () => `position-advertisements-${props.position.id}`,
  () => api.advertisement.index(props.position.id).then(response => response._data!.data.advertisements),
)

useHead({
  title: () => t('page.position.detail.tabs.advertisements'),
})

const detailModal = useTemplateRef<AdvertisementDetailModalExpose>('detailModal')

async function edit(advertisement: AdvertisementShow): Promise<void> {
  await navigateTo(`/positions/${props.position.id}/advertisements/${advertisement.id}/edit`)
}

function onUpdate(advertisement: AdvertisementShow): void {
  const index = advertisements.value.findIndex(item => item.id === advertisement.id)

  if (index !== -1) {
    advertisements.value[index] = advertisement
  }
}

function onDelete(advertisement: AdvertisementShow): void {
  advertisements.value = advertisements.value.filter(item => item.id !== advertisement.id)
}
</script>
