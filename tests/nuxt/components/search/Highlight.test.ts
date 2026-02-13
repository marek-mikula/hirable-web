import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Highlight from '~/components/search/Highlight.vue'

describe('search highlight', () => {
  it('marks the matched words', async () => {
    const wrapper = await mountSuspended(Highlight, {
      props: { text: 'Jan Novák', query: 'novak' },
    })

    expect(wrapper.text()).toBe('Jan Novák')
    expect(wrapper.find('mark').text()).toBe('Novák')
  })
})
