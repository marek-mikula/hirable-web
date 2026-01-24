import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import State from '~/components/advertisement/State.vue'
import { ADVERTISEMENT_STATE } from '~/types/enums'
import { advertisementShow } from './fixtures'

describe('advertisement state', () => {
  it('shows the state of the advertisement', async () => {
    const wrapper = await mountSuspended(State, {
      props: { advertisement: advertisementShow({ state: ADVERTISEMENT_STATE.PAUSED }) },
    })

    expect(wrapper.text()).toBe('Paused')
  })

  it('shows the validity of an active advertisement outside its validity range', async () => {
    const wrapper = await mountSuspended(State, {
      props: { advertisement: advertisementShow({ state: ADVERTISEMENT_STATE.ACTIVE, validTo: '2000-01-01' }) },
    })

    expect(wrapper.text()).toContain('Active')
    expect(wrapper.text()).toContain('Expired')
  })
})
