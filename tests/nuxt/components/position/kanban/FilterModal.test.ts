import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import FilterModal from '~/components/position/kanban/FilterModal.vue'
import type { KanbanFilterModalData, PositionKanbanFilterModalExpose } from '~/types/components/position/kanban/filterModal.types'
import { KANBAN_SORT, SCORE_BAND } from '~/types/enums'

const data: KanbanFilterModalData = {
  filter: { search: 'john', priority: null, scoreBand: SCORE_BAND.GOOD, hurdleResult: null, idleOnly: false },
  sort: KANBAN_SORT.NAME,
  hideEmpty: true,
}

async function openModal(): Promise<VueWrapper> {
  const wrapper = await mountSuspended(FilterModal)

  ;(wrapper.vm as unknown as PositionKanbanFilterModalExpose).open(data)
  await flushPromises()

  return wrapper
}

function submit(wrapper: VueWrapper): void {
  ;(wrapper.findComponent({ name: 'FormBasicSelect' }).element as HTMLElement).closest('form')!.dispatchEvent(new Event('submit'))
}

describe('position kanban filter modal', () => {
  it('applies the changed filters without changing the given data', async () => {
    const wrapper = await openModal()

    const sortSelect = wrapper.findAllComponents({ name: 'FormBasicSelect' }).find(select => select.props('name') === 'sort')!
    await sortSelect.find('select').setValue(KANBAN_SORT.SCORE)

    submit(wrapper)
    await flushPromises()

    expect(wrapper.emitted('apply')).toEqual([[{ ...data, sort: KANBAN_SORT.SCORE }]])
    expect(data.sort).toBe(KANBAN_SORT.NAME)
  })

  it('resets the filters except the search', async () => {
    const wrapper = await openModal()

    await wrapper.findAllComponents({ name: 'CommonButton' }).find(button => button.props('label') === 'Reset filters')!.trigger('click')

    submit(wrapper)
    await flushPromises()

    expect(wrapper.emitted('apply')).toEqual([[{
      filter: { search: 'john', priority: null, scoreBand: null, hurdleResult: null, idleOnly: false },
      sort: KANBAN_SORT.DEFAULT,
      hideEmpty: false,
    }]])
  })
})
