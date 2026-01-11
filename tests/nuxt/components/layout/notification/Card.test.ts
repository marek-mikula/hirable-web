import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import Card from '~/components/layout/notification/Card.vue'
import type { Notification } from '~/repositories/resources'
import { NOTIFICATION_TYPE } from '~/types/enums'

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
})
