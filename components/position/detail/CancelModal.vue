<template>
  <CommonModal
    v-if="position"
    :open="opened"
    :title="$t('modal.position.cancel.title')"
    width="xl"
    @close="close"
    @hidden="clear"
  >
    <template #content>
      <CommonForm
        id="position-cancel-form"
        v-slot="{ isLoading, firstError }"
        :handler="handler"
        class="divide-y divide-gray-200"
      >
        <div class="p-4 space-y-3">
          <CommonAlert
            :title="$t('modal.position.cancel.text')"
            variant="warning"
            static
          />

          <FormTextarea
            v-model="data.reason"
            name="reason"
            :label="$t('model.position.cancelReason')"
            :error="firstError('reason')"
            :maxlength="500"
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
            variant="danger"
            :label="$t('page.position.detail.cancel')"
            :loading="isLoading"
          />
        </div>
      </CommonForm>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import type { PositionShow } from '~/repositories/resources'
import type { FormHandler } from '~/types/components/common/form.types'
import type { CancelData } from '~/repositories/position/inputs'
import type { PositionDetailCancelModalExpose } from '~/types/components/position/detail/cancelModal.types'

const emit = defineEmits<{
  (e: 'cancel'): void
}>()

const toaster = useToaster()
const api = useApi()

const opened = ref<boolean>(false)
const position = ref<PositionShow | null>(null)

const data = ref<CancelData>({
  reason: '',
})

const handler: FormHandler = {
  async onSubmit(): Promise<void> {
    await api.position.cancel(position.value!.id, data.value)

    await toaster.success({ title: 'toast.position.cancel' })

    emit('cancel')

    close()
  },
}

function clear(): void {
  position.value = null
  data.value.reason = ''
}

function open(positionToCancel: PositionShow): void {
  position.value = positionToCancel
  opened.value = true
}

function close(): void {
  opened.value = false
}

defineExpose<PositionDetailCancelModalExpose>({
  open,
  close,
})
</script>
