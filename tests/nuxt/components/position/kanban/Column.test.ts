import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import Column from '~/components/position/kanban/Column.vue'
import type { PositionCandidate, PositionShow } from '~/repositories/resources'
import type { KanbanStep } from '~/types/components/position/kanban/table.types'
import { PROCESS_STEP } from '~/types/enums'

const { canUpdatePosition } = vi.hoisted(() => ({
  canUpdatePosition: vi.fn(() => true),
}))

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

async function mountColumn(step: PROCESS_STEP, count: number) {
  return mountSuspended(Column, {
    props: {
      position: { id: 3, jobSeatsNum: 2 } as PositionShow,
      kanbanStep: kanbanStep(step, count),
      disabled: false,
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
})
