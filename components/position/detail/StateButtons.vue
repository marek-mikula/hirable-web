<template>
  <CommonButton
    v-if="policy.position.close(position)"
    v-tooltip="$t('tooltip.position.close')"
    variant="secondary"
    :icon="LockClosedIcon"
    :label="$t('page.position.detail.close')"
    :loading="closing"
    @click="closePosition"
  />

  <CommonButton
    v-if="policy.position.cancel(position)"
    v-tooltip="$t('tooltip.position.cancel')"
    variant="dangerOutline"
    :icon="XMarkIcon"
    :label="$t('page.position.detail.cancel')"
    @click="cancelModal?.open(position)"
  />

  <CommonButton
    v-if="policy.position.reopen(position)"
    v-tooltip="$t('tooltip.position.reopen')"
    variant="secondary"
    :icon="ArrowPathIcon"
    :label="$t('page.position.detail.reopen')"
    :loading="reopening"
    @click="reopenPosition"
  />

  <Teleport to="#teleports">
    <LazyPositionDetailCancelModal
      v-if="policy.position.cancel(position)"
      ref="cancelModal"
      @cancel="emit('update')"
    />
  </Teleport>
</template>

<script setup lang="ts">
import { ArrowPathIcon, LockClosedIcon, XMarkIcon } from '@heroicons/vue/24/outline'
import type { PositionShow } from '~/repositories/resources'
import type { PositionDetailCancelModalExpose } from '~/types/components/position/detail/cancelModal.types'

const props = defineProps<{
  position: PositionShow
}>()

const emit = defineEmits<{
  (e: 'update'): void
}>()

const policy = usePolicy()
const api = useApi()
const toaster = useToaster()
const modalConfirm = useModalConfirm()
const { t } = useI18n()

const closing = ref<boolean>(false)
const reopening = ref<boolean>(false)

const cancelModal = useTemplateRef<PositionDetailCancelModalExpose>('cancelModal')

async function closePosition(): Promise<void> {
  const confirmed = await modalConfirm.showConfirmModalPromise({
    title: t('modal.position.close.title'),
    text: t('modal.position.close.text'),
    titleIcon: LockClosedIcon,
  })

  if (!confirmed) {
    return
  }

  closing.value = true

  const result = await handle(() => api.position.close(props.position.id))

  closing.value = false

  if (!result.success) {
    return
  }

  await toaster.success({ title: 'toast.position.close' })

  emit('update')
}

async function reopenPosition(): Promise<void> {
  const confirmed = await modalConfirm.showConfirmModalPromise({
    title: t('modal.position.reopen.title'),
    text: t('modal.position.reopen.text'),
    titleIcon: ArrowPathIcon,
  })

  if (!confirmed) {
    return
  }

  reopening.value = true

  const result = await handle(() => api.position.reopen(props.position.id))

  reopening.value = false

  if (!result.success) {
    return
  }

  await toaster.success({ title: 'toast.position.reopen' })

  emit('update')
}
</script>
