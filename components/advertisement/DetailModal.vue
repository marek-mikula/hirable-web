<template>
  <CommonModal
    :open="opened"
    :title="advertisement?.title ?? ''"
    :title-icon="MegaphoneIcon"
    width="3xl"
    @close="close"
    @hidden="clear"
  >
    <template
      v-if="advertisement"
      #content
    >
      <div
        v-if="advertisement.image"
        class="bg-gray-50 flex items-center justify-center min-h-24"
      >
        <CommonSpinner
          v-if="isImageLoading"
          variant="primary"
          size="size-8"
        />
        <img
          v-else-if="imageUrl"
          :src="imageUrl"
          :alt="advertisement.title"
          class="max-h-80 w-full object-contain"
        >
      </div>

      <dl class="divide-y divide-gray-200">
        <div class="p-3 sm:grid sm:grid-cols-3 sm:gap-3">
          <dt class="text-sm font-medium text-gray-900">
            {{ $t('model.common.state') }}
          </dt>
          <dd class="mt-2 text-sm text-gray-700 sm:col-span-2 sm:mt-0">
            <AdvertisementState :advertisement="advertisement" />
          </dd>
        </div>
        <div class="p-3 sm:grid sm:grid-cols-3 sm:gap-3">
          <dt class="text-sm font-medium text-gray-900">
            {{ $t('model.advertisement.validity') }}
          </dt>
          <dd class="mt-2 text-sm text-gray-700 sm:col-span-2 sm:mt-0">
            <AdvertisementValidityRange :validity="advertisement" />
          </dd>
        </div>
        <div class="p-3 sm:grid sm:grid-cols-3 sm:gap-3">
          <dt class="text-sm font-medium text-gray-900">
            {{ $t('model.advertisement.shareSalary') }}
          </dt>
          <dd class="mt-2 text-sm text-gray-700 sm:col-span-2 sm:mt-0">
            {{ getShareLabel(advertisement.shareSalary, position.shareSalary) }}
          </dd>
        </div>
        <div class="p-3 sm:grid sm:grid-cols-3 sm:gap-3">
          <dt class="text-sm font-medium text-gray-900">
            {{ $t('model.advertisement.shareContact') }}
          </dt>
          <dd class="mt-2 text-sm text-gray-700 sm:col-span-2 sm:mt-0">
            {{ getShareLabel(advertisement.shareContact, position.shareContact) }}
          </dd>
        </div>
        <div class="p-3 sm:grid sm:grid-cols-3 sm:gap-3">
          <dt class="text-sm font-medium text-gray-900">
            {{ $t('model.advertisement.publications') }}
          </dt>
          <dd class="mt-2 text-sm text-gray-700 sm:col-span-2 sm:mt-0">
            <AdvertisementPublicationList
              :advertisement-validity="advertisement"
              :publications="advertisement.publications"
            />
          </dd>
        </div>
        <div class="p-3 sm:grid sm:grid-cols-3 sm:gap-3">
          <dt class="text-sm font-medium text-gray-900">
            {{ $t('model.common.createdBy') }}
          </dt>
          <dd class="mt-2 text-sm text-gray-700 sm:col-span-2 sm:mt-0">
            {{ advertisement.user?.fullName ?? '-' }}, {{ formatter.datetime(advertisement.createdAt) }}
          </dd>
        </div>
        <div class="p-4">
          <CommonRichText :html="advertisement.content" />
        </div>
      </dl>

      <div class="p-4 flex items-center justify-between space-x-2">
        <CommonButton
          variant="secondary"
          :label="$t('common.action.close')"
          @click="close"
        />
        <AdvertisementActions
          :advertisement="advertisement"
          :position="position"
          hide-detail
          @edit="onEdit"
          @update="onUpdate"
          @delete="onDelete"
        />
      </div>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { MegaphoneIcon } from '@heroicons/vue/24/outline'
import type { AdvertisementShow, PositionShow } from '~/repositories/resources'
import type { AdvertisementDetailModalExpose } from '~/types/components/advertisement/detailModal.types'

defineProps<{
  position: PositionShow
}>()

const emit = defineEmits<{
  (e: 'edit' | 'update' | 'delete', advertisement: AdvertisementShow): void
}>()

const api = useApi()
const formatter = useFormatter()
const { t } = useI18n()

const opened = ref<boolean>(false)
const advertisement = ref<AdvertisementShow | null>(null)
const imageUrl = ref<string | null>(null)
const isImageLoading = ref<boolean>(false)

function getShareLabel(value: boolean | null, positionValue: boolean): string {
  const label = t((value ?? positionValue) ? 'common.boolean.yes' : 'common.boolean.no')

  return value === null ? t('model.advertisement.inheritedValue', { value: label }) : label
}

async function loadImage(imageId: number): Promise<void> {
  isImageLoading.value = true

  const result = await handle(() => api.file.show(imageId))

  isImageLoading.value = false

  if (!result.success) {
    return
  }

  revokeImage()
  imageUrl.value = URL.createObjectURL(result.result._data!)
}

function revokeImage(): void {
  if (imageUrl.value) {
    URL.revokeObjectURL(imageUrl.value)
  }

  imageUrl.value = null
}

function onEdit(editedAdvertisement: AdvertisementShow): void {
  close()
  emit('edit', editedAdvertisement)
}

function onUpdate(updatedAdvertisement: AdvertisementShow): void {
  advertisement.value = updatedAdvertisement
  emit('update', updatedAdvertisement)
}

function onDelete(deletedAdvertisement: AdvertisementShow): void {
  close()
  emit('delete', deletedAdvertisement)
}

function open(advertisementToShow: AdvertisementShow): void {
  advertisement.value = advertisementToShow
  opened.value = true

  if (advertisementToShow.image) {
    void loadImage(advertisementToShow.image.id)
  }
}

function close(): void {
  opened.value = false
}

function clear(): void {
  advertisement.value = null
  revokeImage()
}

defineExpose<AdvertisementDetailModalExpose>({
  open,
  close,
})
</script>
