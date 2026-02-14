import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Matches from '~/components/search/Matches.vue'
import { searchConfig } from '~/config/search'

describe('search matches', () => {
  it('collapses matches above the limit', async () => {
    const matches = Array.from({ length: searchConfig.maxVisibleMatches + 1 }, () => ({ field: 'notes', text: 'Umí Python' }))

    const wrapper = await mountSuspended(Matches, {
      props: { matches, query: 'python' },
    })

    expect(wrapper.findAll('mark')).toHaveLength(searchConfig.maxVisibleMatches)
    expect(wrapper.text()).toContain('+1')
  })

  it('renders nothing without matches', async () => {
    const wrapper = await mountSuspended(Matches, {
      props: { matches: [], query: 'python' },
    })

    expect(wrapper.text()).toBe('')
  })
})
