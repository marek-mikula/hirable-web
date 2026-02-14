import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Chips from '~/components/search/Chips.vue'
import { searchConfig } from '~/config/search'

describe('search chips', () => {
  it('collapses chips above the limit', async () => {
    const items = Array.from({ length: searchConfig.maxVisibleChips + 2 }, (_, index) => `tag${index}`)

    const wrapper = await mountSuspended(Chips, {
      props: { items, query: 'tag' },
    })

    expect(wrapper.findAll('mark')).toHaveLength(searchConfig.maxVisibleChips)
    expect(wrapper.text()).toContain('+2')
  })
})
