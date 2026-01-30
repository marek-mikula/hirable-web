import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import PublicationBadges from '~/components/advertisement/PublicationBadges.vue'
import { advertisementPublication } from './fixtures'

describe('advertisement publication badges', () => {
  it('shows every publication with its availability', async () => {
    const wrapper = await mountSuspended(PublicationBadges, {
      props: {
        publications: [
          advertisementPublication({ id: 1, label: 'Brno', isAvailable: true }),
          advertisementPublication({ id: 2, isAvailable: false }),
        ],
        advertisementValidity: { validFrom: null, validTo: null },
      },
    })

    const badges = wrapper.findAllComponents({ name: 'CommonBadge' })

    expect(badges.map(badge => [badge.props('label') as string, badge.props('variant') as string])).toEqual([
      ['Facebook · Brno', 'success'],
      ['Facebook', 'secondary'],
    ])
  })

  it('shows a dash without publications', async () => {
    const wrapper = await mountSuspended(PublicationBadges, {
      props: { publications: [], advertisementValidity: { validFrom: null, validTo: null } },
    })

    expect(wrapper.text()).toBe('-')
  })
})
