<template>
  <AdvertisementForm :position="position" />
</template>

<script lang="ts" setup>
import type { PositionShow } from '~/repositories/resources'

const props = defineProps<{
  position: PositionShow
}>()

definePageMeta({
  keepalive: false,
})

const { t } = useI18n()
const policy = usePolicy()

if (!policy.advertisement.store(props.position)) {
  throw createError({ status: 403, fatal: true })
}

useHead({
  title: () => t('page.advertisement.create.title'),
})
</script>
