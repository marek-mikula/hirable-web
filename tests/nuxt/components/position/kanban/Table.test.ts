import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { CheckCircleIcon } from '@heroicons/vue/24/outline'
import { FetchError } from 'ofetch'
import { describe, expect, it, vi } from 'vitest'
import type { ComponentPublicInstance } from 'vue'
import Column from '~/components/position/kanban/Column.vue'
import Table from '~/components/position/kanban/Table.vue'
import type { PositionCandidate, PositionProcessStep, PositionShow } from '~/repositories/resources'
import type { KanbanMoveEvent, KanbanStep } from '~/types/components/position/kanban/table.types'
import { KANBAN_SORT, POSITION_CANDIDATE_PRIORITY, PROCESS_STEP, RESPONSE_CODE, SCORE_BAND } from '~/types/enums'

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

const { indexPositionCandidates } = vi.hoisted(() => ({
  indexPositionCandidates: vi.fn(),
}))

mockNuxtImport('useApi', () => () => ({
  positionProcessStep: {
    index: () => Promise.resolve({ _data: { data: { positionProcessSteps: processSteps } } }),
  },
  positionCandidate: {
    index: indexPositionCandidates,
    setStep,
  },
}))

mockNuxtImport('usePolicy', () => () => ({
  position: { update: () => true, setProcessStepOrder: () => false },
  positionProcessStep: { store: () => false, update: () => false },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
  error: toastError,
}))

function emitFromColumn(wrapper: Awaited<ReturnType<typeof mountKanban>>, index: number, event: unknown): void {
  const column = wrapper.findAllComponents(Column)[index]!.vm as ComponentPublicInstance
  column.$emit('event', event)
}

function positionCandidate(id: number, stepId: number, fullName: string = 'John Doe'): PositionCandidate {
  return {
    id,
    positionId: 3,
    priority: POSITION_CANDIDATE_PRIORITY.NONE,
    updatedAt: `2026-11-1${id}T10:00:00+01:00`,
    step: processStep(stepId, `Step ${stepId}`),
    candidate: { id, fullName },
  } as unknown as PositionCandidate
}

function emitMove(wrapper: Awaited<ReturnType<typeof mountKanban>>, event: KanbanMoveEvent): void {
  ;(wrapper.findAllComponents(Column)[0]!.vm as ComponentPublicInstance).$emit('move', event)
}

function stepCandidateIds(wrapper: Awaited<ReturnType<typeof mountKanban>>): number[][] {
  return wrapper.findAllComponents(Column).map(column => (column.props('kanbanStep') as KanbanStep).positionCandidates.map(item => item.id))
}

function stepCounts(wrapper: Awaited<ReturnType<typeof mountKanban>>): number[] {
  return wrapper.findAllComponents(Column).map(column => (column.props('kanbanStep') as KanbanStep).count)
}

async function mountKanban(positionId: number, positionCandidates: PositionCandidate[] = []) {
  indexPositionCandidates.mockResolvedValue({ _data: { data: { positionCandidates } } })

  const wrapper = await mountSuspended(Table, {
    props: { position: { id: positionId } as PositionShow },
    global: { stubs: { PositionKanbanCard: true, LazyCandidateStoreModal: true } },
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

  it('moves a candidate to another step', async () => {
    setStep.mockResolvedValueOnce({ _data: { data: { positionCandidate: positionCandidate(5, 2) } } })

    const wrapper = await mountKanban(3, [positionCandidate(5, 1)])

    emitMove(wrapper, { positionCandidateId: 5, fromStepId: 1, toStepId: 2 })
    await flushPromises()

    expect(setStep).toHaveBeenCalledWith(3, 5, 2)
    expect(stepCandidateIds(wrapper)).toEqual([[], [5]])
    expect(stepCounts(wrapper)).toEqual([0, 1])
  })

  it('returns the candidate back and shows an error when all job seats of the position are filled', async () => {
    const error = new FetchError('Job seats filled')
    error.response = { _data: { code: RESPONSE_CODE.JOB_SEATS_FILLED } } as never
    setStep.mockRejectedValueOnce(error)

    const wrapper = await mountKanban(4, [positionCandidate(5, 1)])

    emitMove(wrapper, { positionCandidateId: 5, fromStepId: 1, toStepId: 2 })
    await flushPromises()

    expect(toastError).toHaveBeenCalledWith({ title: 'toast.position.candidate.jobSeatsFilled' })
    expect(stepCandidateIds(wrapper)).toEqual([[5], []])
    expect(stepCounts(wrapper)).toEqual([1, 0])
  })

  it('moves a candidate correctly while the candidates are searched', async () => {
    setStep.mockResolvedValueOnce({ _data: { data: { positionCandidate: positionCandidate(5, 2, 'John Doe') } } })

    const wrapper = await mountKanban(5, [positionCandidate(4, 1, 'Jane Roe'), positionCandidate(5, 1, 'John Doe'), positionCandidate(6, 2, 'Jack Poe')])

    await wrapper.find('input[type="search"]').setValue('John')
    await flushPromises()

    emitMove(wrapper, { positionCandidateId: 5, fromStepId: 1, toStepId: 2 })
    await flushPromises()

    await wrapper.find('input[type="search"]').setValue('')
    await flushPromises()

    expect(stepCandidateIds(wrapper)).toEqual([[4], [5, 6]])
  })

  it('passes the horizontal container to the columns for autoscrolling', async () => {
    const wrapper = await mountKanban(6)

    const scrollContainer = wrapper.findAllComponents(Column)[0]!.props('scrollContainer') as HTMLElement | null

    expect(scrollContainer?.classList.contains('overflow-x-auto')).toBe(true)
  })

  it('moves a candidate to the step selected in the move modal', async () => {
    setStep.mockResolvedValueOnce({ _data: { data: { positionCandidate: positionCandidate(5, 2) } } })

    const wrapper = await mountKanban(7, [positionCandidate(5, 1)])

    emitFromColumn(wrapper, 0, { event: 'positionCandidateMoveRequested', positionCandidate: positionCandidate(5, 1) })
    await flushPromises()

    ;(wrapper.findComponent({ name: 'PositionKanbanMoveModal' }).vm as ComponentPublicInstance).$emit('move', [positionCandidate(5, 1)], 2)
    await flushPromises()

    expect(setStep).toHaveBeenCalledWith(7, 5, 2)
    expect(stepCandidateIds(wrapper)).toEqual([[], [5]])
  })

  it('collapses the rejected step by default and toggles collapsed columns', async () => {
    processSteps.push({ ...processStep(9, 'Rejected'), step: PROCESS_STEP.REJECTED, isCustom: false })

    const wrapper = await mountKanban(8)

    const collapsedStates = () => wrapper.findAllComponents(Column).map(column => column.props('collapsed') as boolean)

    expect(collapsedStates()).toEqual([false, false, true])

    ;(wrapper.findAllComponents(Column)[0]!.vm as ComponentPublicInstance).$emit('toggleCollapse')
    await flushPromises()

    expect(collapsedStates()).toEqual([true, false, true])

    processSteps.pop()
  })

  it('filters and sorts candidates in the columns', async () => {
    const wrapper = await mountKanban(9, [
      { ...positionCandidate(4, 1, 'Zoe'), totalScore: 30 },
      { ...positionCandidate(5, 1, 'Adam'), totalScore: 90 },
      { ...positionCandidate(6, 1, 'Mark'), totalScore: 85 },
    ])

    const filterModal = wrapper.findComponent({ name: 'PositionKanbanFilterModal' }).vm as ComponentPublicInstance
    const emptyFilter = { search: null, priority: null, scoreBand: null, hurdleResult: null, idleOnly: false }

    filterModal.$emit('apply', { filter: emptyFilter, sort: KANBAN_SORT.NAME, hideEmpty: false })
    await flushPromises()
    expect(stepCandidateIds(wrapper)[0]).toEqual([5, 6, 4])

    filterModal.$emit('apply', { filter: { ...emptyFilter, scoreBand: SCORE_BAND.STRONG }, sort: KANBAN_SORT.NAME, hideEmpty: true })
    await flushPromises()
    expect(stepCandidateIds(wrapper)).toEqual([[5, 6]])
    expect(wrapper.findComponent({ name: 'CommonIndicator' }).props('number')).toBe(3)
  })

  it('restores the kanban settings of the position', async () => {
    localStorage.setItem('kanban-settings-10', JSON.stringify({ hideEmpty: true, sort: KANBAN_SORT.NAME, collapsedStepIds: [2] }))

    const wrapper = await mountKanban(10, [positionCandidate(4, 1, 'Zoe'), positionCandidate(5, 1, 'Adam')])

    expect(stepCandidateIds(wrapper)).toEqual([[5, 4]])
    expect(wrapper.findAllComponents(Column).map(column => column.props('collapsed') as boolean)).toEqual([false])

    localStorage.removeItem('kanban-settings-10')
  })

  it('moves selected candidates to a step at once', async () => {
    setStep
      .mockResolvedValueOnce({ _data: { data: { positionCandidate: positionCandidate(4, 2) } } })
      .mockResolvedValueOnce({ _data: { data: { positionCandidate: positionCandidate(5, 2) } } })

    const wrapper = await mountKanban(11, [positionCandidate(4, 1), positionCandidate(5, 1), positionCandidate(6, 1)])

    await wrapper.findAllComponents({ name: 'CommonButton' }).find(button => button.props('icon') === CheckCircleIcon)!.trigger('click')

    emitFromColumn(wrapper, 0, { event: 'positionCandidateSelectionToggled', id: 4 })
    emitFromColumn(wrapper, 0, { event: 'positionCandidateSelectionToggled', id: 5 })
    await flushPromises()

    expect(wrapper.findAllComponents(Column)[0]!.props('selectedIds')).toEqual([4, 5])

    const moveModal = wrapper.findComponent({ name: 'PositionKanbanMoveModal' })
    ;(moveModal.vm as ComponentPublicInstance).$emit('move', [positionCandidate(4, 1), positionCandidate(5, 1)], 2)
    await flushPromises()

    expect(setStep).toHaveBeenNthCalledWith(1, 11, 4, 2)
    expect(setStep).toHaveBeenNthCalledWith(2, 11, 5, 2)
    expect(stepCandidateIds(wrapper)).toEqual([[6], [4, 5]])
    expect(wrapper.findAllComponents(Column)[0]!.props('selectable')).toBe(false)
  })
})
