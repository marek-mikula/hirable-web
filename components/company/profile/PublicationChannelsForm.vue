<template>
  <div class="divide-y divide-gray-200 border border-gray-200 rounded-md bg-white shadow-xs overflow-hidden">
    <div class="px-4 py-3 bg-gray-100">
      <h2 class="text-base font-semibold leading-7 text-gray-900">
        {{ $t('page.company.settings.publicationChannels.title') }}
      </h2>
    </div>
    <div class="px-4 py-3 space-y-2">
      <CommonAlert
        variant="info"
        :title="$t('page.company.settings.publicationChannels.info')"
        static
      />

      <CommonTable
        :columns="[
          { key: 'name', label: $t('model.publicationChannel.name') },
          { key: 'actions', label: $t('common.table.actions') },
        ]"
        :items="publicationChannels"
        :loading="loading"
        :key-attribute="'id'"
      >
        <template #nameSlot="{ item }">
          {{ item.name }}
        </template>

        <template #actionsSlot="{ item }">
          <div class="flex items-center gap-1">
            <CommonButton
              v-if="policy.publicationChannel.update(item)"
              v-tooltip="$t('common.action.edit')"
              variant="secondary"
              :size="3"
              :icon="PencilIcon"
              @click="updateModal?.open(item)"
            />
            <CommonButton
              v-if="policy.publicationChannel.delete(item)"
              v-tooltip="$t('common.action.delete')"
              variant="danger"
              :size="3"
              :icon="TrashIcon"
              @click="deletePublicationChannel(item)"
            />
          </div>
        </template>

        <template #empty>
          {{ $t('page.company.settings.publicationChannels.empty') }}
        </template>
      </CommonTable>
    </div>

    <PublicationChannelUpdateModal
      ref="updateModal"
      @update="onUpdate"
    />
  </div>
</template>

<script setup lang="ts">
import { PencilIcon, TrashIcon } from '@heroicons/vue/24/outline'
import type { PublicationChannel } from '~/repositories/resources'
import type { PublicationChannelUpdateModalExpose } from '~/types/components/publicationChannel/updateModal.types'

const api = useApi()
const policy = usePolicy()
const toaster = useToaster()
const modalConfirm = useModalConfirm()
const { t } = useI18n()

const loading = ref<boolean>(false)
const publicationChannels = ref<PublicationChannel[]>([])

const updateModal = useTemplateRef<PublicationChannelUpdateModalExpose>('updateModal')

async function loadPublicationChannels(): Promise<void> {
  loading.value = true

  const result = await handle(() => api.publicationChannel.index().then(response => response._data!.data.publicationChannels))

  loading.value = false

  if (!result.success) {
    return
  }

  publicationChannels.value = result.result
}

function onUpdate(publicationChannel: PublicationChannel): void {
  const index = publicationChannels.value.findIndex(item => item.id === publicationChannel.id)

  if (index !== -1) {
    publicationChannels.value.splice(index, 1, publicationChannel)
  }
}

async function deletePublicationChannel(publicationChannel: PublicationChannel): Promise<void> {
  const confirmed = await modalConfirm.showConfirmModalPromise({
    title: t('modal.publicationChannel.delete.title'),
    text: t('modal.publicationChannel.delete.text', { name: publicationChannel.name }),
  })

  if (!confirmed) {
    return
  }

  const result = await handle(() => api.publicationChannel.delete(publicationChannel.id))

  if (!result.success) {
    return
  }

  await toaster.success({
    title: 'toast.publicationChannel.delete',
  })

  publicationChannels.value = publicationChannels.value.filter(item => item.id !== publicationChannel.id)
}

onMounted(loadPublicationChannels)
</script>
