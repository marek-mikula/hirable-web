import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import type { VueWrapper } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Actions from '~/components/advertisement/Actions.vue'
import Info from '~/components/advertisement/detail/Info.vue'
import type { AdvertisementShow } from '~/repositories/resources'
import { advertisementShow, position } from '../fixtures'

mockNuxtImport('usePolicy', () => () => ({
  advertisement: {
    update: () => true,
    delete: () => true,
    publish: () => true,
    pause: () => false,
  },
}))

function mountInfo(advertisement: AdvertisementShow) {
  return mountSuspended(Info, {
    props: { advertisement, position: position() },
  })
}

describe('advertisement detail info', () => {
  it('shows the advertisement information and content', async () => {
    const wrapper = await mountInfo(advertisementShow({
      title: 'Tester wanted',
      content: '<p>Great team</p>',
      user: { fullName: 'Jane Doe' } as AdvertisementShow['user'],
    }))

    expect(wrapper.text()).toContain('Tester wanted')
    expect(wrapper.text()).toContain('Developer')
    expect(wrapper.text()).toContain('Draft')
    expect(wrapper.text()).toContain('Unlimited')
    expect(wrapper.text()).toContain('Jane Doe')
    expect(wrapper.html()).toContain('<p>Great team</p>')
  })

  it('marks share settings inherited from the position', async () => {
    const wrapper = await mountInfo(advertisementShow({ shareSalary: null, shareContact: true }))

    expect(wrapper.text()).toContain('Yes (by position)')
    expect(wrapper.text()).not.toContain('No (by position)')
  })

  it('re-emits the advertisement actions', async () => {
    const advertisement = advertisementShow()
    const updated = advertisementShow({ title: 'Updated' })
    const wrapper = await mountInfo(advertisement)
    const actions = wrapper.findComponent(Actions) as VueWrapper

    actions.vm.$emit('edit', advertisement)
    actions.vm.$emit('update', updated)
    actions.vm.$emit('delete', advertisement)

    expect(wrapper.emitted('edit')).toEqual([[advertisement]])
    expect(wrapper.emitted('update')).toEqual([[updated]])
    expect(wrapper.emitted('delete')).toEqual([[advertisement]])
  })
})
