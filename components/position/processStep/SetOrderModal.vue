<template>
  <CommonModal
    :open="opened"
    :title="$t('modal.position.processStep.setOrder.title')"
    :title-icon="ViewColumnsIcon"
    @close="close"
    @hidden="clear"
  >
    <template #content>
      <CommonForm
        id="position-kanban-set-process-step-order-form"
        v-slot="{ isLoading }"
        :handler="handler"
        class="divide-y divide-strong"
      >
        <div class="divide-y divide-strong">
          <div class="p-4 space-y-3">
            <div class="space-y-2">
              <FormLabel
                class="block"
                :label="$t('modal.position.processStep.setOrder.order')"
                required
              />

              <ul
                ref="orderList"
                class="space-y-1"
              >
                <li
                  v-for="step in order"
                  :key="step.id"
                  class="flex min-h-11 items-center space-x-2 rounded-control border border-strong bg-surface px-2.5 py-1 lg:min-h-9"
                >
                  <ArrowsPointingOutIcon class="size-4.5 shrink-0 text-muted drag-handle cursor-move" />
                  <span class="flex-1 text-sm">
                    {{ getProcessStepLabel(step) }}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="p-4 flex items-center justify-between space-x-2">
          <CommonButton
            variant="secondary"
            :label="$t('common.action.close')"
            @click="close"
          />
          <CommonButton
            type="submit"
            variant="primary"
            :label="$t('common.action.confirm')"
            :loading="isLoading"
          />
        </div>
      </CommonForm>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import _ from 'lodash'
import { ViewColumnsIcon, ArrowsPointingOutIcon } from '@heroicons/vue/24/outline'
import type { FormHandler } from '~/types/components/common/form.types'
import type { PositionShow, PositionProcessStep } from '~/repositories/resources'
import type { SetOrderData } from '~/repositories/positionProcessStep/inputs'
import type { PositionProcessStepSetOrderModalExpose } from '~/types/components/position/processStep/setOrderModal.types'
import { getProcessStepLabel } from '~/functions/processStep'
import { moveArrayItem } from '~/functions/common'

const props = defineProps<{
  position: PositionShow
}>()

const emit = defineEmits<{
  (e: 'update', newOrder: Record<number, number>): void
}>()
const api = useApi()
const toaster = useToaster()

const opened = ref<boolean>(false)
const order = ref<PositionProcessStep[]>([])

const orderList = useTemplateRef<HTMLElement>('orderList')

useSortable(orderList, {
  handle: '.drag-handle',
  onUpdate: ({ oldIndex, newIndex }) => {
    moveArrayItem(order.value, oldIndex, newIndex)
  },
})

const handler: FormHandler = {
  async onSubmit(): Promise<void> {
    const data: SetOrderData = {
      order: _.map(order.value, 'id'),
    }

    const response = await api.positionProcessStep.setOrder(props.position.id, data)

    await toaster.success({
      title: 'toast.position.processStep.setOrder',
    })

    const { order: newOrder } = response._data!.data

    emit('update', newOrder)

    close()
  },
}

function open(positionProcessSteps: PositionProcessStep[]): void {
  order.value = positionProcessSteps
  opened.value = true
}

function close(): void {
  opened.value = false
}

function clear(): void {
  order.value = []
}

defineExpose<PositionProcessStepSetOrderModalExpose>({
  open,
  close,
})
</script>
