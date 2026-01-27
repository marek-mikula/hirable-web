<template>
  <CommonModal
    :open="opened"
    :title="$t(publicationChannel ? 'modal.publicationChannel.update.title' : 'modal.publicationChannel.store.title')"
    @close="close"
    @hidden="clear"
  >
    <template #content>
      <CommonForm
        id="publication-channel-form"
        v-slot="{ isLoading, firstError }"
        :handler="handler"
        class="divide-y divide-gray-200"
      >
        <div class="p-4">
          <FormInput
            v-model="data.name"
            name="name"
            :label="$t('model.publicationChannel.name')"
            :error="firstError('name')"
            :maxlength="100"
            required
          />
        </div>

        <div class="p-4 flex items-center justify-between">
          <CommonButton
            variant="secondary"
            :label="$t('common.action.close')"
            @click="close"
          />
          <CommonButton
            type="submit"
            variant="primary"
            :label="$t(publicationChannel ? 'common.action.save' : 'common.action.create')"
            :loading="isLoading"
          />
        </div>
      </CommonForm>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import type { FormHandler } from '~/types/components/common/form.types'
import type { PublicationChannel } from '~/repositories/resources'
import type { StoreData } from '~/repositories/publicationChannel/inputs'
import type { PublicationChannelFormModalExpose } from '~/types/components/publicationChannel/formModal.types'

const emit = defineEmits<{
  (e: 'store' | 'update', publicationChannel: PublicationChannel): void
}>()

const api = useApi()
const toaster = useToaster()

const opened = ref<boolean>(false)
const publicationChannel = ref<PublicationChannel | null>(null)
const data = ref<StoreData>({ name: null })

const handler: FormHandler = {
  async onSubmit(): Promise<void> {
    if (publicationChannel.value) {
      const response = await api.publicationChannel.update(publicationChannel.value.id, data.value)

      await toaster.success({ title: 'toast.publicationChannel.update' })

      emit('update', response._data!.data.publicationChannel)
    }
    else {
      const response = await api.publicationChannel.store(data.value)

      await toaster.success({ title: 'toast.publicationChannel.store' })

      emit('store', response._data!.data.publicationChannel)
    }

    close()
  },
}

function open(publicationChannelToUpdate?: PublicationChannel): void {
  publicationChannel.value = publicationChannelToUpdate ?? null
  data.value.name = publicationChannelToUpdate?.name ?? null
  opened.value = true
}

function close(): void {
  opened.value = false
}

function clear(): void {
  publicationChannel.value = null
  data.value.name = null
}

defineExpose<PublicationChannelFormModalExpose>({
  open,
  close,
})
</script>
