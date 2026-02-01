import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import PublicationLink from '~/components/advertisement/PublicationLink.vue'

const { toastSuccess } = vi.hoisted(() => ({
  toastSuccess: vi.fn(() => Promise.resolve()),
}))

mockNuxtImport('useToaster', () => () => ({
  success: toastSuccess,
}))

const link = 'http://localhost:3000/apply?token=ad.abc'

describe('advertisement publication link', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('hides the long link behind copy and open actions', async () => {
    const wrapper = await mountSuspended(PublicationLink, { props: { link } })

    expect(wrapper.text()).not.toContain(link)
    expect(wrapper.text()).toContain('Copy link')
    expect(wrapper.find('a').attributes()).toMatchObject({ href: link, target: '_blank', rel: 'noopener noreferrer' })
  })

  it('copies the link to the clipboard', async () => {
    const writeText = vi.fn(() => Promise.resolve())
    vi.stubGlobal('navigator', { clipboard: { writeText } })

    const wrapper = await mountSuspended(PublicationLink, { props: { link } })

    await wrapper.find('button').trigger('click')
    await flushPromises()

    expect(writeText).toHaveBeenCalledWith(link)
    expect(toastSuccess).toHaveBeenCalledWith({ title: 'toast.common.copiedToClipboard' })

    vi.unstubAllGlobals()
  })
})
