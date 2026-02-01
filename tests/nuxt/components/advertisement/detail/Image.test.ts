import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Image from '~/components/advertisement/detail/Image.vue'
import type { File } from '~/repositories/resources'

const { showFile } = vi.hoisted(() => ({
  showFile: vi.fn(() => Promise.resolve({ _data: new Blob(['image']) })),
}))

mockNuxtImport('useApi', () => () => ({
  file: {
    show: showFile,
  },
}))

describe('advertisement detail image', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('loads the image and releases its object URL on unmount', async () => {
    const createObjectURL = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:image')
    const revokeObjectURL = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined)

    const wrapper = await mountSuspended(Image, {
      props: { image: { id: 7 } as File, alt: 'Senior developer wanted' },
    })
    await flushPromises()

    expect(showFile).toHaveBeenCalledWith(7)
    expect(createObjectURL).toHaveBeenCalled()
    expect(wrapper.find('img').attributes()).toMatchObject({ src: 'blob:image', alt: 'Senior developer wanted' })

    wrapper.unmount()

    expect(revokeObjectURL).toHaveBeenCalledWith('blob:image')
  })
})
