import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import StateButtons from '~/components/position/detail/StateButtons.vue'
import type { PositionShow } from '~/repositories/resources'
import { POSITION_STATE } from '~/types/enums'

const { closePosition, reopenPosition, confirm } = vi.hoisted(() => ({
  closePosition: vi.fn(() => Promise.resolve({ _data: { data: null } })),
  reopenPosition: vi.fn(() => Promise.resolve({ _data: { data: null } })),
  confirm: vi.fn(() => Promise.resolve(true)),
}))

mockNuxtImport('useApi', () => () => ({
  position: {
    close: closePosition,
    reopen: reopenPosition,
  },
}))

mockNuxtImport('usePolicy', () => () => ({
  position: {
    close: (position: PositionShow) => position.state === POSITION_STATE.OPENED,
    cancel: (position: PositionShow) => position.state === POSITION_STATE.OPENED,
    reopen: (position: PositionShow) => [POSITION_STATE.CLOSED, POSITION_STATE.CANCELED].includes(position.state),
  },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
}))

mockNuxtImport('useModalConfirm', () => () => ({
  showConfirmModalPromise: confirm,
}))

function mountButtons(state: POSITION_STATE): Promise<VueWrapper> {
  return mountSuspended(StateButtons, {
    props: { position: { id: 3, state } as PositionShow },
    global: {
      stubs: {
        teleport: true,
      },
    },
  })
}

function buttonLabels(wrapper: VueWrapper): string[] {
  return wrapper.findAllComponents({ name: 'CommonButton' }).map(button => button.props('label') as string)
}

describe('position detail state buttons', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('shows close and cancel buttons for an opened position', async () => {
    const wrapper = await mountButtons(POSITION_STATE.OPENED)

    expect(buttonLabels(wrapper)).toEqual(['Close', 'Cancel position'])
  })

  it.each([
    POSITION_STATE.CLOSED,
    POSITION_STATE.CANCELED,
  ])('shows only the reopen button for a %s position', async (state) => {
    const wrapper = await mountButtons(state)

    expect(buttonLabels(wrapper)).toEqual(['Reopen'])
  })

  it('closes the position after confirmation and emits update', async () => {
    const wrapper = await mountButtons(POSITION_STATE.OPENED)

    await wrapper.findAllComponents({ name: 'CommonButton' })[0]!.trigger('click')
    await flushPromises()

    expect(confirm).toHaveBeenCalledOnce()
    expect(closePosition).toHaveBeenCalledWith(3)
    expect(wrapper.emitted('update')).toHaveLength(1)
  })

  it('does not close the position when the confirmation is declined', async () => {
    confirm.mockResolvedValueOnce(false)

    const wrapper = await mountButtons(POSITION_STATE.OPENED)

    await wrapper.findAllComponents({ name: 'CommonButton' })[0]!.trigger('click')
    await flushPromises()

    expect(closePosition).not.toHaveBeenCalled()
    expect(wrapper.emitted('update')).toBeUndefined()
  })

  it('reopens the position after confirmation and emits update', async () => {
    const wrapper = await mountButtons(POSITION_STATE.CLOSED)

    await wrapper.findAllComponents({ name: 'CommonButton' })[0]!.trigger('click')
    await flushPromises()

    expect(reopenPosition).toHaveBeenCalledWith(3)
    expect(wrapper.emitted('update')).toHaveLength(1)
  })
})
