<template>
  <div class="space-y-3 lg:space-y-4">
    <CommonAlert
      variant="info"
      :title="$t('page.company.publicationChannels.info')"
      static
    />

    <DataGridTable
      ref="dataGrid"
      :identifier="GRID.PUBLICATION_CHANNEL"
      :callee="getPublicationChannels"
      :clicker="onRowClick"
    >
      <template #actions>
        <CommonButton
          v-if="policy.publicationChannel.store()"
          variant="primary"
          :label="$t('page.company.publicationChannels.create')"
          @click="formModal?.open()"
        />
      </template>

      <template #nameSlot="{ item }">
        <span class="inline-flex items-center gap-2">
          {{ item.name }}
          <CommonBadge
            v-if="!item.isCustom"
            v-tooltip="$t('page.company.publicationChannels.systemTooltip')"
            variant="secondary"
            :label="$t('page.company.publicationChannels.system')"
          />
        </span>
      </template>

      <template #actionsSlot="{ item }">
        <CommonButton
          v-if="policy.publicationChannel.delete(item)"
          v-tooltip="$t('common.action.delete')"
          variant="danger"
          :size="2"
          :icon="TrashIcon"
          @click="onDelete(item)"
        />
      </template>

      <template #publicationsSlot="{ item }">
        {{ item.publicationsCount }}
      </template>

      <template #createdAtSlot="{ item }">
        {{ $formatter.datetime(item.createdAt) }}
      </template>
    </DataGridTable>

    <PublicationChannelFormModal
      ref="formModal"
      @store="refresh"
      @update="refresh"
    />
  </div>
</template>

<script setup lang="ts">
import { TrashIcon } from '@heroicons/vue/24/outline'
import type { PublicationChannelList } from '~/repositories/resources'
import type { DataGridTableExpose, GridQueryString } from '~/types/components/dataGrid/table.types'
import type { PublicationChannelFormModalExpose } from '~/types/components/publicationChannel/formModal.types'
import companyRole from '~/middleware/companyRole'
import { GRID, ROLE } from '~/types/enums'

definePageMeta({
  middleware: [
    companyRole(ROLE.ADMIN),
  ],
})

const api = useApi()
const policy = usePolicy()
const toaster = useToaster()
const modalConfirm = useModalConfirm()
const { t } = useI18n()

useHead({
  title: () => t('page.company.publicationChannels.title'),
})

const dataGrid = useTemplateRef<DataGridTableExpose>('dataGrid')
const formModal = useTemplateRef<PublicationChannelFormModalExpose>('formModal')

async function getPublicationChannels(query: GridQueryString) {
  return (await api.publicationChannel.index(query))._data!.data.publicationChannels
}

function onRowClick(publicationChannel: PublicationChannelList): void {
  if (policy.publicationChannel.update(publicationChannel)) {
    formModal.value?.open(publicationChannel)
  }
}

async function refresh(): Promise<void> {
  await dataGrid.value?.refresh()
}

async function onDelete(publicationChannel: PublicationChannelList): Promise<void> {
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

  await refresh()
}
</script>
