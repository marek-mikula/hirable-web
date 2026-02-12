import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import SetOrderModal from '~/components/position/processStep/SetOrderModal.vue'
import type { PositionProcessStep, PositionShow } from '~/repositories/resources'
import type { UseSortableOptions } from '~/types/composables/sortable.types'
import type { PositionProcessStepSetOrderModalExpose } from '~/types/components/position/processStep/setOrderModal.types'

const { setOrder, sortableOptions } = vi.hoisted(() => ({
  setOrder: vi.fn(() => Promise.resolve({ _data: { data: { order: {} } } })),
  sortableOptions: { value: null as UseSortableOptions | null },
}))

mockNuxtImport('useApi', () => () => ({
  positionProcessStep: { setOrder },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
}))

mockNuxtImport('useSortable', () => (_element: unknown, options: UseSortableOptions) => {
  sortableOptions.value = options
})

function step(id: number): PositionProcessStep {
  return { id, positionId: 3, step: `customStep${id}`, label: `Step ${id}`, order: id, isCustom: true, isFixed: false, isRepeatable: false, triggersAction: null }
}

describe('position process step set order modal', () => {
  it('sends the order changed by dragging', async () => {
    const wrapper = await mountSuspended(SetOrderModal, {
      props: { position: { id: 3 } as PositionShow },
    })

    ;(wrapper.vm as unknown as PositionProcessStepSetOrderModalExpose).open([step(1), step(2), step(3)])
    await flushPromises()

    sortableOptions.value!.onUpdate!({ item: document.createElement('li'), from: document.createElement('ul'), to: document.createElement('ul'), oldIndex: 0, newIndex: 2 })

    await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
    await flushPromises()

    expect(setOrder).toHaveBeenCalledWith(3, { order: [2, 3, 1] })
  })
})
