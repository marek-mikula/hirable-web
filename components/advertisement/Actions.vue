<template>
  <div class="flex items-center gap-1">
    <CommonButton
      v-if="!hideDetail && policy.advertisement.show(advertisement, position)"
      v-tooltip="$t('common.action.show')"
      variant="secondary"
      :size="1"
      :icon="EyeIcon"
      @click="emit('show', advertisement)"
    />
    <CommonButton
      v-if="policy.advertisement.update(advertisement, position)"
      v-tooltip="$t('common.action.edit')"
      variant="secondary"
      :size="1"
      :icon="PencilIcon"
      :disabled="isLoading"
      @click="emit('edit', advertisement)"
    />
    <CommonButton
      v-if="policy.advertisement.publish(advertisement, position)"
      v-tooltip="$t(advertisement.state === ADVERTISEMENT_STATE.PAUSED ? 'common.action.resume' : 'common.action.publish')"
      variant="secondary"
      :size="1"
      :icon="PlayIcon"
      :loading="isPublishing"
      :disabled="isLoading"
      @click="publish"
    />
    <CommonButton
      v-if="policy.advertisement.pause(advertisement, position)"
      v-tooltip="$t('common.action.pause')"
      variant="secondary"
      :size="1"
      :icon="PauseIcon"
      :loading="isPausing"
      :disabled="isLoading"
      @click="pause"
    />
    <CommonButton
      v-if="policy.advertisement.delete(advertisement, position)"
      v-tooltip="$t('common.action.delete')"
      variant="secondary"
      :size="1"
      :icon="TrashIcon"
      :loading="isDeleting"
      :disabled="isLoading"
      @click="deleteAdvertisement"
    />
  </div>
</template>

<script setup lang="ts">
import { EyeIcon, PauseIcon, PencilIcon, PlayIcon, TrashIcon } from '@heroicons/vue/24/outline'
import type { AdvertisementShow, PositionShow } from '~/repositories/resources'
import { ADVERTISEMENT_STATE } from '~/types/enums'

const props = withDefaults(defineProps<{
  advertisement: AdvertisementShow
  position: PositionShow
  hideDetail?: boolean
}>(), {
  hideDetail: false,
})

const emit = defineEmits<{
  (e: 'show' | 'edit' | 'update' | 'delete', advertisement: AdvertisementShow): void
}>()

const api = useApi()
const policy = usePolicy()
const toaster = useToaster()
const modalConfirm = useModalConfirm()
const { t } = useI18n()

const isPublishing = ref<boolean>(false)
const isPausing = ref<boolean>(false)
const isDeleting = ref<boolean>(false)

const isLoading = computed<boolean>(() => isPublishing.value || isPausing.value || isDeleting.value)

async function publish(): Promise<void> {
  isPublishing.value = true

  const result = await handle(() => api.advertisement.publish(props.position.id, props.advertisement.id))

  isPublishing.value = false

  if (!result.success) {
    return
  }

  await toaster.success({
    title: 'toast.advertisement.publish',
  })

  emit('update', result.result._data!.data.advertisement)
}

async function pause(): Promise<void> {
  isPausing.value = true

  const result = await handle(() => api.advertisement.pause(props.position.id, props.advertisement.id))

  isPausing.value = false

  if (!result.success) {
    return
  }

  await toaster.success({
    title: 'toast.advertisement.pause',
  })

  emit('update', result.result._data!.data.advertisement)
}

async function deleteAdvertisement(): Promise<void> {
  const confirmed = await modalConfirm.showConfirmModalPromise({
    title: t('modal.advertisement.delete.title'),
    text: t('modal.advertisement.delete.text', { title: props.advertisement.title }),
  })

  if (!confirmed) {
    return
  }

  isDeleting.value = true

  const result = await handle(() => api.advertisement.delete(props.position.id, props.advertisement.id))

  isDeleting.value = false

  if (!result.success) {
    return
  }

  await toaster.success({
    title: 'toast.advertisement.delete',
  })

  emit('delete', props.advertisement)
}
</script>
