import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { FetchError } from 'ofetch'
import { describe, expect, it, vi } from 'vitest'
import type { ComponentPublicInstance } from 'vue'
import Column from '~/components/position/kanban/Column.vue'
import Table from '~/components/position/kanban/Table.vue'
import type { PositionCandidate, PositionProcessStep, PositionShow } from '~/repositories/resources'
import type { KanbanStep } from '~/types/components/position/kanban/table.types'
import { RESPONSE_CODE } from '~/types/enums'

function processStep(id: number, label: string): PositionProcessStep {
  return {
    id,
    positionId: 1,
    step: `customStep${id}`,
    label,
    order: id,
    isCustom: true,
    isFixed: false,
    isRepeatable: false,
    triggersAction: null,
  }
}

const processSteps = [processStep(1, 'First round'), processStep(2, 'Second round')]

const { setStep, toastError } = vi.hoisted(() => ({
  setStep: vi.fn(),
  toastError: vi.fn(() => Promise.resolve()),
}))

mockNuxtImport('useApi', () => () => ({
  positionProcessStep: {
    index: () => Promise.resolve({ _data: { data: { positionProcessSteps: processSteps } } }),
  },
  positionCandidate: {
    index: () => Promise.resolve({ _data: { data: { positionCandidates: [] } } }),
    setStep,
  },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
  error: toastError,
}))

function emitFromColumn(wrapper: Awaited<ReturnType<typeof mountKanban>>, index: number, event: unknown): void {
  const column = wrapper.findAllComponents(Column)[index]!.vm as ComponentPublicInstance
  column.$emit('event', event)
}

async function mountKanban(positionId: number) {
  const wrapper = await mountSuspended(Table, {
    props: { position: { id: positionId } as PositionShow },
    global: { stubs: { PositionKanbanCard: true } },
  })
  await flushPromises()

  return wrapper
}

describe('position kanban table', () => {
  it('removes the column of a deleted process step', async () => {
    const wrapper = await mountKanban(1)
    expect(wrapper.findAllComponents(Column)).toHaveLength(2)

    emitFromColumn(wrapper, 0, { event: 'positionProcessStepDeleted', positionProcessStepId: 1 })
    await flushPromises()

    expect(wrapper.findAllComponents(Column)).toHaveLength(1)
    expect(wrapper.text()).not.toContain('First round')
  })

  it('shows the updated process step in its column', async () => {
    const wrapper = await mountKanban(2)

    emitFromColumn(wrapper, 1, { event: 'positionProcessStepUpdated', positionProcessStep: processStep(2, 'Final round') })
    await flushPromises()

    expect(wrapper.text()).toContain('Final round')
    expect(wrapper.text()).not.toContain('Second round')
  })

  it('shows an error when all job seats of the position are filled', async () => {
    const error = new FetchError('Job seats filled')
    error.response = { _data: { code: RESPONSE_CODE.JOB_SEATS_FILLED } } as never
    setStep.mockRejectedValueOnce(error)

    const wrapper = await mountKanban(3)

    const toColumn = wrapper.findAllComponents(Column)[1]!
    const kanbanStep = toColumn.props('kanbanStep') as KanbanStep
    kanbanStep.positionCandidates.push({ id: 5 } as PositionCandidate)

    const element = (id: string) => ({ getAttribute: () => id }) as unknown as HTMLElement

    ;(wrapper.findAllComponents(Column)[0]!.vm as ComponentPublicInstance).$emit('add', {
      item: element('5'),
      from: element('1'),
      to: element('2'),
      oldIndex: 0,
      newIndex: 1,
    })
    await flushPromises()

    expect(setStep).toHaveBeenCalledWith(3, 5, 2)
    expect(toastError).toHaveBeenCalledWith({ title: 'toast.position.candidate.jobSeatsFilled' })
    expect((wrapper.findAllComponents(Column)[1]!.props('kanbanStep') as KanbanStep).count).toBe(0)
    expect((wrapper.findAllComponents(Column)[0]!.props('kanbanStep') as KanbanStep).count).toBe(1)
  })
})
