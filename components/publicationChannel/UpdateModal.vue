<template>
  <CommonModal
    :open="opened"
    :title="$t('modal.publicationChannel.update.title')"
    @close="close"
    @hidden="clear"
  >
    <template #content>
      <CommonForm
        id="publication-channel-update-form"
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
            :label="$t('common.action.save')"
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
import type { UpdateData } from '~/repositories/publicationChannel/inputs'
import type { PublicationChannelUpdateModalExpose } from '~/types/components/publicationChannel/updateModal.types'

const emit = defineEmits<{
  (e: 'update', publicationChannel: PublicationChannel): void
}>()

const api = useApi()
const toaster = useToaster()

const opened = ref<boolean>(false)
const publicationChannel = ref<PublicationChannel | null>(null)
const data = ref<UpdateData>({ name: null })

const handler: FormHandler = {
  async onSubmit(): Promise<void> {
    const response = await api.publicationChannel.update(publicationChannel.value!.id, data.value)

    await toaster.success({
      title: 'toast.publicationChannel.update',
    })

    emit('update', response._data!.data.publicationChannel)

    close()
  },
}

function open(publicationChannelToUpdate: PublicationChannel): void {
  publicationChannel.value = publicationChannelToUpdate
  data.value.name = publicationChannelToUpdate.name
  opened.value = true
}

function close(): void {
  opened.value = false
}

function clear(): void {
  publicationChannel.value = null
  data.value.name = null
}

defineExpose<PublicationChannelUpdateModalExpose>({
  open,
  close,
})
</script>
