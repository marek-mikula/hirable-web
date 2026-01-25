import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import DetailModal from '~/components/advertisement/DetailModal.vue'
import type { AdvertisementDetailModalExpose } from '~/types/components/advertisement/detailModal.types'
import { advertisementList, advertisementShow, position } from './fixtures'

const { showAdvertisement } = vi.hoisted(() => ({
  showAdvertisement: vi.fn(),
}))

mockNuxtImport('useApi', () => () => ({
  advertisement: {
    show: showAdvertisement,
  },
}))

describe('advertisement detail modal', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('loads the full advertisement when opened from a list item', async () => {
    showAdvertisement.mockResolvedValueOnce({ _data: { data: { advertisement: advertisementShow({ content: '<p>Loaded content</p>' }) } } })

    const wrapper = await mountSuspended(DetailModal, {
      props: { position: position() },
    })

    ;(wrapper.vm as unknown as AdvertisementDetailModalExpose).open(advertisementList())
    await flushPromises()

    expect(showAdvertisement).toHaveBeenCalledWith(3, 10)
    expect(document.body.innerHTML).toContain('Loaded content')

    wrapper.unmount()
  })
})
