<template>
  <AdvertisementForm
    :position="position"
    :advertisement="advertisement"
  />
</template>

<script lang="ts" setup>
import type { AdvertisementShow, PositionShow } from '~/repositories/resources'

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
  () => `advertisement-edit-${advertisementId.value}`,
  () => api.advertisement.show(props.position.id, advertisementId.value).then(response => response._data!.data.advertisement),
)

if (!policy.advertisement.update(advertisement.value, props.position)) {
  throw createError({ status: 403, fatal: true })
}

useHead({
  title: () => advertisement.value.title,
})
</script>
