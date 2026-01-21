import { mountSuspended } from '@nuxt/test-utils/runtime'
import { beforeEach, describe, expect, it } from 'vitest'
import Item from '~/components/note/Item.vue'
import type { NoteShow } from '~/repositories/resources'
import { NOTABLE_TYPE } from '~/types/enums'
import { authUser, noteShow, noteUser } from './fixtures'

function mountItem(note: NoteShow) {
  return mountSuspended(Item, {
    props: {
      note,
      notableType: NOTABLE_TYPE.CANDIDATE,
      notableId: 3,
      mentionSearcher: () => [],
    },
  })
}

describe('note item', () => {
  beforeEach(() => {
    useState('user').value = authUser(1)
  })

  it('shows the content, mentioned users and author actions with the reminder to the author', async () => {
    const wrapper = await mountItem(noteShow({
      content: '<b>Bold</b> text',
      remindAt: new Date(2030, 0, 2, 8, 15).toISOString(),
      mentionedUsers: [noteUser(4, 'John Mentioned')],
    }))

    expect(wrapper.find('b').exists()).toBe(false)
    expect(wrapper.text()).toContain('<b>Bold</b> text')
    expect(wrapper.text()).toContain('John Mentioned')
    expect(wrapper.text()).toContain('Reminder 2. 1. 2030, 08:15')
    expect(wrapper.findAll('button')).toHaveLength(2)
  })

  it('hides the actions and the reminder from other users', async () => {
    useState('user').value = authUser(2)

    const wrapper = await mountItem(noteShow({
      remindAt: new Date(2030, 0, 2, 8, 15).toISOString(),
    }))

    expect(wrapper.text()).not.toContain('Reminder')
    expect(wrapper.findAll('button')).toHaveLength(0)
  })

  it('switches to the edit form', async () => {
    const wrapper = await mountItem(noteShow())

    await wrapper.findAll('button')[0]!.trigger('click')

    expect(wrapper.findComponent({ name: 'NoteForm' }).exists()).toBe(true)
  })
})
