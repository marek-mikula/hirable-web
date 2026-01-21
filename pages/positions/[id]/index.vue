<template>
  <div class="grid lg:grid-cols-3 gap-3 lg:gap-4 items-start">
    <PositionDetailInfo
      :position="position"
      class="col-span-1 lg:col-span-2 min-w-0"
      @update="onUpdate"
    />

    <div class="col-span-1 flex flex-col gap-3 lg:gap-4">
      <NotePanel
        :key="position.id"
        :notable-type="NOTABLE_TYPE.POSITION"
        :notable-id="position.id"
        :mention-searcher="createPositionUsersSearcher(position.id, true)"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { PositionShow } from '~/repositories/resources'
import { NOTABLE_TYPE } from '~/types/enums'
import { createPositionUsersSearcher } from '~/functions/search'

defineProps<{
  position: PositionShow
}>()

const emit = defineEmits<{
  (e: 'update', position: PositionShow): void
}>()

function onUpdate(position: PositionShow): void {
  emit('update', position)
}
</script>
