import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Form from '~/components/note/Form.vue'
import type { StoreData } from '~/repositories/note/inputs'
import type { NoteShow } from '~/repositories/resources'
import { NOTABLE_TYPE } from '~/types/enums'
import { noteShow, noteUser } from './fixtures'

const { storeNote, updateNote } = vi.hoisted(() => ({
  storeNote: vi.fn((_type: NOTABLE_TYPE, _id: number, _data: StoreData) => Promise.resolve({ _data: { data: { note: {} } } })),
  updateNote: vi.fn((_type: NOTABLE_TYPE, _id: number, _noteId: number, _data: StoreData) => Promise.resolve({ _data: { data: { note: {} } } })),
}))

mockNuxtImport('useApi', () => () => ({
  note: {
    store: storeNote,
    update: updateNote,
  },
}))

mockNuxtImport('useToaster', () => () => ({
  success: () => Promise.resolve(),
}))

function mountForm(note?: NoteShow): Promise<VueWrapper> {
  return mountSuspended(Form, {
    props: {
      notableType: NOTABLE_TYPE.POSITION,
      notableId: 3,
      mentionSearcher: () => [],
      note,
    },
  })
}

async function submitForm(wrapper: VueWrapper): Promise<void> {
  await wrapper.findComponent({ name: 'CommonForm' }).trigger('submit')
  await flushPromises()
}

describe('note form', () => {
  afterEach(() => {
    storeNote.mockClear()
    updateNote.mockClear()
  })

  it('stores a note with the reminder converted from the local time', async () => {
    const wrapper = await mountForm()

    await wrapper.find('textarea[name="content"]').setValue('Call back.')
    await wrapper.find('input[name="remindAt"]').setValue('2030-12-01T10:30')
    await submitForm(wrapper)

    expect(storeNote).toHaveBeenCalledOnce()
    const [notableType, notableId, data] = storeNote.mock.calls[0]!
    expect(notableType).toBe(NOTABLE_TYPE.POSITION)
    expect(notableId).toBe(3)
    expect(data.content).toBe('Call back.')
    expect(data.mentionedUsers).toEqual([])
    expect(new Date(data.remindAt!).getTime()).toBe(new Date(2030, 11, 1, 10, 30).getTime())
    expect(wrapper.emitted('save')).toHaveLength(1)
    expect((wrapper.find('textarea[name="content"]').element as HTMLTextAreaElement).value).toBe('')
  })

  it('stores a note without a reminder', async () => {
    const wrapper = await mountForm()

    await wrapper.find('textarea[name="content"]').setValue('Call back.')
    await submitForm(wrapper)

    expect(storeNote.mock.calls[0]![2].remindAt).toBeNull()
  })

  it('updates a note with its current values', async () => {
    const remindAt = new Date(2030, 0, 2, 8, 15).toISOString()
    const wrapper = await mountForm(noteShow({
      remindAt,
      mentionedUsers: [noteUser(4, 'John Mentioned')],
    }))

    expect(wrapper.find('input[name="remindAt"]').isVisible()).toBe(true)

    await submitForm(wrapper)

    expect(updateNote).toHaveBeenCalledOnce()
    const [, , noteId, data] = updateNote.mock.calls[0]!
    expect(noteId).toBe(10)
    expect(data.content).toBe('Call the candidate back.')
    expect(data.mentionedUsers).toEqual([4])
    expect(new Date(data.remindAt!).getTime()).toBe(new Date(remindAt).getTime())
    expect(storeNote).not.toHaveBeenCalled()
  })
})
