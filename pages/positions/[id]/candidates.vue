<template>
  <div>
    <PositionKanbanTable :position="position" />
  </div>
</template>

<script lang="ts" setup>
import type { PositionShow } from '~/repositories/resources'

const props = defineProps<{
  position: PositionShow
}>()

const { t } = useI18n()
const policy = usePolicy()

if (!policy.positionCandidate.index(props.position)) {
  throw createError({ status: 403, fatal: true })
}

useHead({
  title: () => t('page.position.detail.tabs.candidates'),
})
</script>
