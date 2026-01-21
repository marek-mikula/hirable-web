import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Card from '~/components/layout/notification/Card.vue'
import type { Notification } from '~/repositories/resources'
import { NOTABLE_TYPE, NOTIFICATION_TYPE } from '~/types/enums'

const maliciousName = '<img src=x onerror="window.injected=true">'

function newCandidateNotification(candidateName: string): Notification {
  return {
    id: 1,
    type: NOTIFICATION_TYPE.POSITION_NEW_CANDIDATE,
    data: {
      positionId: 1,
      positionName: 'Developer',
      candidateId: 1,
      candidateName,
    },
    readAt: null,
    createdAt: new Date().toISOString(),
  }
}

function noteNotification(type: NOTIFICATION_TYPE, notableType: NOTABLE_TYPE): Notification {
  return {
    id: 2,
    type,
    data: {
      noteId: 1,
      authorId: 1,
      authorName: 'Jane Doe',
      notableType,
      notableId: 5,
      notableName: 'Developer',
      content: 'Call back.',
    },
    readAt: null,
    createdAt: new Date().toISOString(),
  }
}

describe('notification card', () => {
  it('renders the translated message with notification data', async () => {
    const wrapper = await mountSuspended(Card, {
      props: { notification: newCandidateNotification('Jane Doe') },
    })

    expect(wrapper.text()).toContain('A new candidate Jane Doe has applied for the position Developer.')
  })

  it('renders notification data as text, not HTML', async () => {
    const wrapper = await mountSuspended(Card, {
      props: { notification: newCandidateNotification(maliciousName) },
    })

    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.text()).toContain(maliciousName)
  })

  it('renders a note mention of a position', async () => {
    const wrapper = await mountSuspended(Card, {
      props: { notification: noteNotification(NOTIFICATION_TYPE.NOTE_MENTIONED, NOTABLE_TYPE.POSITION) },
    })

    expect(wrapper.text()).toContain('Mentioned in a note')
    expect(wrapper.text()).toContain('Jane Doe mentioned you in a note on position Developer: "Call back."')
  })

  it('renders a note reminder of a candidate', async () => {
    const wrapper = await mountSuspended(Card, {
      props: { notification: noteNotification(NOTIFICATION_TYPE.NOTE_REMINDER, NOTABLE_TYPE.CANDIDATE) },
    })

    expect(wrapper.text()).toContain('A reminder of your note on candidate Developer: "Call back."')
  })
})
