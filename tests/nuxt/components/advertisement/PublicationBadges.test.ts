import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import PublicationBadges from '~/components/advertisement/PublicationBadges.vue'
import { advertisementPublication } from './fixtures'

const advertisementValidity = { validFrom: null, validTo: null }

describe('advertisement publication badges', () => {
  it('shows every publication with its availability', async () => {
    const wrapper = await mountSuspended(PublicationBadges, {
      props: {
        publications: [
          advertisementPublication({ id: 1, label: 'Brno', isAvailable: true }),
          advertisementPublication({ id: 2, isAvailable: false }),
        ],
        advertisementValidity,
      },
    })

    const badges = wrapper.findAllComponents({ name: 'CommonBadge' })

    expect(badges.map(badge => [badge.props('label') as string, badge.props('variant') as string])).toEqual([
      ['Facebook · Brno', 'success'],
      ['Facebook', 'secondary'],
    ])
  })

  it('collapses publications over the limit into a counter', async () => {
    const wrapper = await mountSuspended(PublicationBadges, {
      props: {
        publications: [1, 2, 3, 4, 5].map(id => advertisementPublication({ id, label: `Label ${id}` })),
        advertisementValidity,
      },
    })

    const labels = wrapper.findAllComponents({ name: 'CommonBadge' }).map(badge => badge.props('label') as string)

    expect(labels).toEqual(['Facebook · Label 1', 'Facebook · Label 2', 'Facebook · Label 3', '+2'])
  })

  it('shows a dash without publications', async () => {
    const wrapper = await mountSuspended(PublicationBadges, {
      props: { publications: [], advertisementValidity },
    })

    expect(wrapper.text()).toBe('-')
  })
})
