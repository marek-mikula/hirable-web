import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import MoveModal from '~/components/position/kanban/MoveModal.vue'
import type { PositionCandidate, PositionProcessStep } from '~/repositories/resources'
import type { PositionKanbanMoveModalExpose } from '~/types/components/position/kanban/moveModal.types'

function step(id: number): PositionProcessStep {
  return { id, positionId: 3, step: `customStep${id}`, label: `Step ${id}`, order: id, isCustom: true, isFixed: false, isRepeatable: false, triggersAction: null }
}

const positionCandidate = { id: 5, step: step(1) } as PositionCandidate

async function openModal() {
  const wrapper = await mountSuspended(MoveModal, {
    props: { steps: [step(1), step(2), step(3)] },
  })

  ;(wrapper.vm as unknown as PositionKanbanMoveModalExpose).open([positionCandidate])
  await flushPromises()

  return wrapper
}

describe('position kanban move modal', () => {
  it('offers only steps other than the current step of the candidate', async () => {
    const wrapper = await openModal()

    expect(wrapper.findComponent({ name: 'FormBasicSelect' }).props('options')).toEqual([
      { value: 2, label: 'Step 2' },
      { value: 3, label: 'Step 3' },
    ])
  })

  it('emits the candidates and the selected step', async () => {
    const wrapper = await openModal()

    const select = wrapper.findComponent({ name: 'FormBasicSelect' })
    await select.find('select').setValue('3')
    ;(select.element as HTMLElement).closest('form')!.dispatchEvent(new Event('submit'))
    await flushPromises()

    expect(wrapper.emitted('move')).toEqual([[[positionCandidate], 3]])
  })
})
