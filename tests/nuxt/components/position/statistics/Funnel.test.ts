import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Funnel from '~/components/position/statistics/Funnel.vue'
import { PROCESS_STEP } from '~/types/enums'

describe('position statistics funnel', () => {
  it('scales the bars to the largest stage', async () => {
    const wrapper = await mountSuspended(Funnel, {
      props: {
        funnel: [
          { step: PROCESS_STEP.NEW, count: 4, conversionRate: null },
          { step: PROCESS_STEP.INTERVIEW, count: 2, conversionRate: 50 },
          { step: PROCESS_STEP.OFFER, count: 0, conversionRate: 0 },
        ],
      },
    })

    const widths = wrapper.findAll('li .bg-primary-500').map(bar => bar.attributes('style'))

    expect(widths).toEqual(['width: 100%;', 'width: 50%;', 'width: 0%;'])
    expect(wrapper.text()).toContain('50 %')
  })

  it('renders empty bars when there are no candidates', async () => {
    const wrapper = await mountSuspended(Funnel, {
      props: {
        funnel: [{ step: PROCESS_STEP.NEW, count: 0, conversionRate: null }],
      },
    })

    expect(wrapper.find('li .bg-primary-500').attributes('style')).toBe('width: 0%;')
  })
})
