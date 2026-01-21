import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ComponentPublicInstance } from 'vue'
import Panel from '~/components/note/Panel.vue'
import type { NoteShow } from '~/repositories/resources'
import { NOTABLE_TYPE } from '~/types/enums'
import { authUser, noteShow } from './fixtures'

const { indexNotes } = vi.hoisted(() => ({
  indexNotes: vi.fn((_type: NOTABLE_TYPE, _id: number) => Promise.resolve({ _data: { data: { notes: [] as NoteShow[] } } })),
}))

mockNuxtImport('useApi', () => () => ({
  note: {
    index: indexNotes,
  },
}))

function mountPanel() {
  return mountSuspended(Panel, {
    props: {
      notableType: NOTABLE_TYPE.CANDIDATE,
      notableId: 3,
      mentionSearcher: () => [],
    },
  })
}

describe('note panel', () => {
  beforeEach(() => {
    useState('user').value = authUser(1)
    indexNotes.mockClear()
  })

  it('shows the empty state', async () => {
    const wrapper = await mountPanel()
    await flushPromises()

    expect(indexNotes).toHaveBeenCalledWith(NOTABLE_TYPE.CANDIDATE, 3)
    expect(wrapper.text()).toContain('There are no notes yet.')
  })

  it('lists notes and keeps them in sync with the children', async () => {
    indexNotes.mockResolvedValueOnce({ _data: { data: { notes: [noteShow({ id: 1, content: 'First' }), noteShow({ id: 2, content: 'Second' })] } } })

    const wrapper = await mountPanel()
    await flushPromises()

    expect(wrapper.findAllComponents({ name: 'NoteItem' })).toHaveLength(2)

    const form = wrapper.findComponent({ name: 'NoteForm' }).vm as ComponentPublicInstance
    form.$emit('save', noteShow({ id: 3, content: 'Newest' }))
    await flushPromises()

    const items = wrapper.findAllComponents({ name: 'NoteItem' })
    expect(items).toHaveLength(3)
    expect(items[0]!.text()).toContain('Newest')

    const firstItem = items[0]!.vm as ComponentPublicInstance
    firstItem.$emit('update', noteShow({ id: 3, content: 'Updated' }))
    await flushPromises()
    expect(wrapper.findAllComponents({ name: 'NoteItem' })[0]!.text()).toContain('Updated')

    firstItem.$emit('delete', noteShow({ id: 3 }))
    await flushPromises()
    expect(wrapper.findAllComponents({ name: 'NoteItem' })).toHaveLength(2)
  })
})
