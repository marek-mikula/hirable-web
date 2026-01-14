import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { ComponentPublicInstance } from 'vue'
import Column from '~/components/position/kanban/Column.vue'
import Table from '~/components/position/kanban/Table.vue'
import type { PositionProcessStep, PositionShow } from '~/repositories/resources'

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

mockNuxtImport('useApi', () => () => ({
  positionProcessStep: {
    index: () => Promise.resolve({ _data: { data: { positionProcessSteps: processSteps } } }),
  },
  positionCandidate: {
    index: () => Promise.resolve({ _data: { data: { positionCandidates: [] } } }),
  },
}))

function emitFromColumn(wrapper: Awaited<ReturnType<typeof mountKanban>>, index: number, event: unknown): void {
  const column = wrapper.findAllComponents(Column)[index]!.vm as ComponentPublicInstance
  column.$emit('event', event)
}

async function mountKanban(positionId: number) {
  const wrapper = await mountSuspended(Table, {
    props: { position: { id: positionId } as PositionShow },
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
})
