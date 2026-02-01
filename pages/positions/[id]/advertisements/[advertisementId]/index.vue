<template>
  <div class="grid lg:grid-cols-3 gap-3 lg:gap-4 items-start">
    <AdvertisementDetailInfo
      :advertisement="advertisement"
      :position="position"
      class="col-span-1 lg:col-span-2 min-w-0"
      @edit="edit"
      @update="onUpdate"
      @delete="backToList"
    />

    <div class="col-span-1 flex flex-col gap-3 lg:gap-4 min-w-0">
      <div class="overflow-hidden bg-white shadow-xs rounded-md border border-gray-200">
        <div class="p-3 bg-gray-100 border-b border-gray-200">
          <h2 class="font-semibold text-gray-900">
            {{ $t('model.advertisement.sections.publications') }}
          </h2>
        </div>
        <div class="p-3 text-sm text-gray-700">
          <AdvertisementPublicationList
            :advertisement-validity="advertisement"
            :publications="advertisement.publications"
          />
        </div>
      </div>

      <AdvertisementDetailImage
        v-if="advertisement.image"
        :image="advertisement.image"
        :alt="advertisement.title"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { Advertisement, AdvertisementShow, PositionShow } from '~/repositories/resources'

const props = defineProps<{
  position: PositionShow
}>()

definePageMeta({
  keepalive: false,
})

const api = useApi()
const policy = usePolicy()
const advertisementId = useRouteParam<number>('advertisementId', val => parseInt(val))

const { data: advertisement } = await useRequiredAsyncData<AdvertisementShow>(
  () => `advertisement-detail-${advertisementId.value}`,
  () => api.advertisement.show(props.position.id, advertisementId.value).then(response => response._data!.data.advertisement),
)

if (!policy.advertisement.show(advertisement.value, props.position)) {
  throw createError({ status: 403, fatal: true })
}

useHead({
  title: () => advertisement.value.title,
})

async function edit(advertisementToEdit: Advertisement): Promise<void> {
  await navigateTo(`/positions/${props.position.id}/advertisements/${advertisementToEdit.id}/edit`)
}

function onUpdate(updatedAdvertisement: AdvertisementShow): void {
  advertisement.value = updatedAdvertisement
}

async function backToList(): Promise<void> {
  await navigateTo(`/positions/${props.position.id}/advertisements`)
}
</script>
