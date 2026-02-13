import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Tabs from '~/components/search/Tabs.vue'
import { SEARCH_TAB } from '~/types/enums'

describe('search tabs', () => {
  it('links only tabs with results and caps large counts', async () => {
    const wrapper = await mountSuspended(Tabs, {
      props: {
        query: 'novak',
        activeTab: SEARCH_TAB.POSITIONS,
        counts: {
          [SEARCH_TAB.CANDIDATES]: 1200,
          [SEARCH_TAB.POSITIONS]: 2,
          [SEARCH_TAB.CONTACTS]: 0,
        },
      },
    })

    const links = wrapper.findAll('a')

    expect(links).toHaveLength(2)
    expect(links[0]!.attributes('href')).toBe('/search?q=novak&tab=candidates')
    expect(links[0]!.text()).toContain('999+')
    expect(links[1]!.classes()).toContain('bg-primary-50')
    expect(wrapper.findAll('span.cursor-default')).toHaveLength(1)
  })
})
