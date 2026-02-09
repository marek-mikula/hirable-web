import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import ClosureAlert from '~/components/position/detail/ClosureAlert.vue'
import type { PositionShow } from '~/repositories/resources'
import { POSITION_STATE } from '~/types/enums'

function position(overrides: Partial<PositionShow>): PositionShow {
  return { id: 3, closedAt: null, cancelReason: null, ...overrides } as PositionShow
}

describe('position detail closure alert', () => {
  it('does not show anything for an opened position', async () => {
    const wrapper = await mountSuspended(ClosureAlert, {
      props: { position: position({ state: POSITION_STATE.OPENED }) },
    })

    expect(wrapper.findComponent({ name: 'CommonAlert' }).exists()).toBe(false)
  })

  it('shows that the position has been closed', async () => {
    const wrapper = await mountSuspended(ClosureAlert, {
      props: { position: position({ state: POSITION_STATE.CLOSED, closedAt: '2026-11-14T10:00:00+01:00' }) },
    })

    const alert = wrapper.findComponent({ name: 'CommonAlert' })

    expect(alert.props('variant')).toBe('secondary')
    expect(alert.text()).toContain('The position was closed on')
  })

  it('shows the reason of a canceled position', async () => {
    const wrapper = await mountSuspended(ClosureAlert, {
      props: { position: position({ state: POSITION_STATE.CANCELED, closedAt: '2026-11-14T10:00:00+01:00', cancelReason: 'No budget.' }) },
    })

    const alert = wrapper.findComponent({ name: 'CommonAlert' })

    expect(alert.props('variant')).toBe('danger')
    expect(alert.text()).toContain('The position was canceled on')
    expect(alert.text()).toContain('Reason for cancellation: No budget.')
  })
})
