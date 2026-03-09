import { describe, expect, it } from 'vitest'
import type { Notification } from '~/repositories/resources'
import { NOTABLE_TYPE, NOTIFICATION_TYPE } from '~/types/enums'

function noteNotification(type: NOTIFICATION_TYPE, notableType: string): Notification {
  return {
    id: 1,
    type,
    data: { notableType, notableId: 5 },
    readAt: null,
    createdAt: new Date().toISOString(),
  }
}

describe('useLayoutNotificationCard', () => {
  it('routes note notifications to the notable detail', () => {
    const { getRoute } = useLayoutNotificationCard()

    expect(getRoute(noteNotification(NOTIFICATION_TYPE.NOTE_MENTIONED, NOTABLE_TYPE.POSITION))).toBe('/positions/5')
    expect(getRoute(noteNotification(NOTIFICATION_TYPE.NOTE_REMINDER, NOTABLE_TYPE.CANDIDATE))).toBe('/candidates/5')
    expect(getRoute(noteNotification(NOTIFICATION_TYPE.NOTE_REMINDER, 'unknown'))).toBeNull()
  })

  it('translates note notifications by the notable type', () => {
    const { getTranslationKey } = useLayoutNotificationCard()

    expect(getTranslationKey(noteNotification(NOTIFICATION_TYPE.NOTE_MENTIONED, NOTABLE_TYPE.CANDIDATE))).toBe('note.mentioned.candidate')
    expect(getTranslationKey(noteNotification(NOTIFICATION_TYPE.POSITION_OPENED, NOTABLE_TYPE.CANDIDATE))).toBe('position.opened')
  })

  it('routes closed, canceled and reopened position notifications to the position detail', () => {
    const { getRoute, getCardVariant } = useLayoutNotificationCard()

    const closed: Notification = { id: 1, type: NOTIFICATION_TYPE.POSITION_CLOSED, data: { positionId: 7 }, readAt: null, createdAt: new Date().toISOString() }
    const canceled: Notification = { id: 2, type: NOTIFICATION_TYPE.POSITION_CANCELED, data: { positionId: 7 }, readAt: null, createdAt: new Date().toISOString() }
    const reopened: Notification = { id: 3, type: NOTIFICATION_TYPE.POSITION_REOPENED, data: { positionId: 7 }, readAt: null, createdAt: new Date().toISOString() }

    expect(getRoute(closed)).toBe('/positions/7')
    expect(getRoute(canceled)).toBe('/positions/7')
    expect(getCardVariant(closed)).toBe('info')
    expect(getCardVariant(canceled)).toBe('warning')
    expect(getRoute(reopened)).toBe('/positions/7')
    expect(getCardVariant(reopened)).toBe('success')
  })

  it('routes the candidate creation attached notification to the candidate detail', () => {
    const { getRoute } = useLayoutNotificationCard()

    const attached: Notification = { id: 1, type: NOTIFICATION_TYPE.CANDIDATE_CREATION_ATTACHED, data: { candidateId: 9, candidateName: 'Jan Novák', fileName: 'cv.pdf' }, readAt: null, createdAt: new Date().toISOString() }

    expect(getRoute(attached)).toBe('/candidates/9')
  })

  it('routes the candidate creation succeeded notification to the candidate detail', () => {
    const { getRoute } = useLayoutNotificationCard()

    const succeeded: Notification = { id: 1, type: NOTIFICATION_TYPE.CANDIDATE_CREATION_SUCCEEDED, data: { candidateId: 9, candidateName: 'Jan Novák' }, readAt: null, createdAt: new Date().toISOString() }

    expect(getRoute(succeeded)).toBe('/candidates/9')
  })

  it('routes the canceled evaluation notification to the candidates of the position', () => {
    const { getRoute } = useLayoutNotificationCard()

    const canceled: Notification = { id: 1, type: NOTIFICATION_TYPE.POSITION_CANDIDATE_EVALUATION_CANCELED, data: { positionId: 7 }, readAt: null, createdAt: new Date().toISOString() }

    expect(getRoute(canceled)).toBe('/positions/7/candidates')
  })
})
