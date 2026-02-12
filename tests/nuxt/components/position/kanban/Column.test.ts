import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import Column from '~/components/position/kanban/Column.vue'
import type { PositionCandidate, PositionShow } from '~/repositories/resources'
import type { KanbanStep } from '~/types/components/position/kanban/table.types'
import { PROCESS_STEP } from '~/types/enums'
import type { UseSortableOptions } from '~/types/composables/sortable.types'

const { canUpdatePosition } = vi.hoisted(() => ({
  canUpdatePosition: vi.fn(() => true),
}))

const { sortableOptions } = vi.hoisted(() => ({
  sortableOptions: { value: null as UseSortableOptions | null },
}))

mockNuxtImport('useSortable', () => (_element: unknown, options: UseSortableOptions) => {
  sortableOptions.value = options
})

mockNuxtImport('usePolicy', () => () => ({
  position: { update: canUpdatePosition },
  positionProcessStep: { update: () => false },
}))

function kanbanStep(step: PROCESS_STEP, count: number): KanbanStep {
  return {
    step: { id: 1, positionId: 3, step, label: null, order: 1, isCustom: false, isFixed: true, isRepeatable: false, triggersAction: null },
    count,
    positionCandidates: Array.from({ length: count }, (_, index) => ({ id: index + 1 }) as PositionCandidate),
  }
}

async function mountColumn(step: PROCESS_STEP, count: number, scrollContainer: HTMLElement | null = null, collapsed = false) {
  return mountSuspended(Column, {
    props: {
      position: { id: 3, jobSeatsNum: 2 } as PositionShow,
      kanbanStep: kanbanStep(step, count),
      disabled: false,
      scrollContainer,
      collapsed,
      selectable: false,
      selectedIds: [],
    },
    global: { stubs: { PositionKanbanCard: true, teleport: true } },
  })
}

describe('position kanban column', () => {
  beforeEach(() => {
    canUpdatePosition.mockReturnValue(true)
  })

  it('shows filled job seats in the placement step', async () => {
    const wrapper = await mountColumn(PROCESS_STEP.PLACEMENT, 1)
    const badge = wrapper.findComponent({ name: 'CommonBadge' })

    expect(badge.props('label')).toBe('Filled 1/2')
    expect(badge.props('variant')).toBe('secondary')
  })

  it('highlights the placement step when all job seats are filled', async () => {
    const wrapper = await mountColumn(PROCESS_STEP.PLACEMENT, 2)

    expect(wrapper.findComponent({ name: 'CommonBadge' }).props('variant')).toBe('danger')
  })

  it('does not show job seats in other steps', async () => {
    const wrapper = await mountColumn(PROCESS_STEP.SHORTLIST, 1)

    expect(wrapper.findComponent({ name: 'CommonBadge' }).exists()).toBe(false)
  })

  it('does not show job seats to users who cannot update the position', async () => {
    canUpdatePosition.mockReturnValue(false)

    const wrapper = await mountColumn(PROCESS_STEP.PLACEMENT, 1)

    expect(wrapper.findComponent({ name: 'CommonBadge' }).exists()).toBe(false)
  })

  it('emits the moved candidate when a candidate is dropped into the column', async () => {
    const wrapper = await mountColumn(PROCESS_STEP.SHORTLIST, 0)

    const item = document.createElement('div')
    item.dataset.id = '5'
    const from = document.createElement('div')
    from.dataset.id = '7'

    sortableOptions.value!.onAdd!({ item, from, to: from, oldIndex: 0, newIndex: 0 })

    expect(sortableOptions.value).toMatchObject({ group: 'positionCandidates', handle: '.candidate-drag-handle', sort: false })
    expect(wrapper.emitted('move')).toEqual([[{ positionCandidateId: 5, fromStepId: 7, toStepId: 1 }]])
  })

  it('scrolls the kanban container while dragging with the fallback drag and drop', async () => {
    const scrollContainer = document.createElement('div')
    await mountColumn(PROCESS_STEP.SHORTLIST, 0, scrollContainer)

    expect(sortableOptions.value).toMatchObject({ forceFallback: true, fallbackOnBody: true, scrollSensitivity: 80 })
    expect(toValue(sortableOptions.value!.scroll)).toBe(scrollContainer)
  })

  it('accepts a dropped candidate also near an empty column', async () => {
    await mountColumn(PROCESS_STEP.SHORTLIST, 0)

    expect(sortableOptions.value!.emptyInsertThreshold).toBe(50)
  })

  it('hides candidates of a collapsed column and toggles the collapse', async () => {
    const wrapper = await mountColumn(PROCESS_STEP.PLACEMENT, 2, null, true)

    expect(wrapper.findAllComponents({ name: 'PositionKanbanCard' })).toHaveLength(0)
    expect(wrapper.findComponent({ name: 'CommonBadge' }).exists()).toBe(false)

    await wrapper.findAllComponents({ name: 'CommonButton' })[0]!.trigger('click')

    expect(wrapper.emitted('toggleCollapse')).toHaveLength(1)

    await wrapper.setProps({ collapsed: false })

    expect(wrapper.findAllComponents({ name: 'PositionKanbanCard' })).toHaveLength(2)
  })

  it('renders a limited number of candidates and shows more on demand', async () => {
    const wrapper = await mountColumn(PROCESS_STEP.SHORTLIST, 25)

    expect(wrapper.findAllComponents({ name: 'PositionKanbanCard' })).toHaveLength(20)

    const showMoreButton = wrapper.findAllComponents({ name: 'CommonButton' }).find(button => button.props('label') === 'Show more (5)')!
    await showMoreButton.trigger('click')

    expect(wrapper.findAllComponents({ name: 'PositionKanbanCard' })).toHaveLength(25)
    expect(wrapper.findAllComponents({ name: 'CommonButton' }).some(button => String(button.props('label')).startsWith('Show more'))).toBe(false)
  })
})
