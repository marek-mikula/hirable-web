<template>
  <LazyCommonModal
    v-if="modalConfirmData"
    :open="isOpened"
    :title="modalConfirmData.title"
    :title-icon="modalConfirmData.titleIcon"
    @close="close"
  >
    <template #body>
      <component
        :is="modalConfirmData.text"
        v-if="modalConfirmData.html"
      />
      <p
        v-else
        class="text-sm text-muted"
      >
        {{ modalConfirmData.text }}
      </p>
    </template>
    <template #foot>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <CommonButton
          variant="secondary"
          :label="modalConfirmData.cancelButtonText ?? $t('common.action.close')"
          @click="cancel"
        />
        <CommonButton
          variant="primary"
          :label="modalConfirmData.confirmButtonText ?? $t('common.action.confirm')"
          :loading="modalConfirmData.loading"
          @click="confirm"
        />
      </div>
    </template>
  </LazyCommonModal>
</template>

<script setup lang="ts">
const { modalConfirmData } = useModalConfirm()

const isOpened = ref<boolean>(false)

function confirm(): void {
  // call onConfirm callback
  if (modalConfirmData.value!.onConfirmed) {
    modalConfirmData.value!.onConfirmed()
  }

  // user needs to close the modal manually after confirmation
  if (modalConfirmData.value!.manual) {
    return
  }

  close()
}

function cancel(): void {
  // call onCancel callback
  if (modalConfirmData.value!.onCanceled) {
    modalConfirmData.value!.onCanceled()
  }

  close()
}

function close(): void {
  // call onClose callback
  if (modalConfirmData.value!.onClose) {
    modalConfirmData.value!.onClose()
  }

  isOpened.value = false
}

watch(modalConfirmData, (val) => {
  if (val) {
    isOpened.value = true
  }
})
</script>
