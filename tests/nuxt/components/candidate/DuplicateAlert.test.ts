import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import DuplicateAlert from '~/components/candidate/DuplicateAlert.vue'
import type { Candidate } from '~/repositories/resources'

const { duplicateIndex, navigateTo } = vi.hoisted(() => ({
  navigateTo: vi.fn(),
  duplicateIndex: vi.fn((_id: number) => Promise.resolve({ _data: { data: { candidates: [] as Candidate[] } } })),
}))

mockNuxtImport('navigateTo', () => navigateTo)

mockNuxtImport('useApi', () => () => ({
  candidate: {
    duplicateIndex,
  },
}))

const candidate = { id: 1, fullName: 'Jan Novák', updatedAt: '2026-11-14T10:00:00+01:00' } as Candidate

describe('candidate duplicate alert', () => {
  it('lists possible duplicates of the candidate', async () => {
    duplicateIndex.mockResolvedValueOnce({ _data: { data: { candidates: [
      { id: 2, fullName: 'Jan Novak', email: 'jan.novak@example.com', phone: '+420777123456' } as Candidate,
    ] } } })

    const wrapper = await mountSuspended(DuplicateAlert, { props: { candidate } })
    await flushPromises()

    expect(duplicateIndex).toHaveBeenCalledWith(1)
    expect(wrapper.text()).toContain('Jan Novak')

    await wrapper.findComponent({ name: 'CommonButton' }).trigger('click')

    expect(navigateTo).toHaveBeenCalledWith({ path: '/candidates/merge/1', query: { duplicate: 2 } })
  })

  it('renders nothing without duplicates', async () => {
    const wrapper = await mountSuspended(DuplicateAlert, { props: { candidate } })
    await flushPromises()

    expect(wrapper.find('ul').exists()).toBe(false)
  })
})
