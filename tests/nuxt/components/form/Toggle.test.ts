import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Toggle from '~/components/form/Toggle.vue'

describe('form toggle', () => {
  it('positions the visually hidden checkbox inside its label so focusing it does not scroll the page', async () => {
    const wrapper = await mountSuspended(Toggle, {
      props: { name: 'requirements[0][mandatory]' },
    })

    const label = wrapper.get('label')

    expect(label.classes()).toContain('relative')
    expect(label.get('input[type="checkbox"]').classes()).toContain('sr-only')
  })
})
