import type { Notification } from '~/repositories/resources'
import type { NotificationCardVariant } from '~/types/components/layout/notification/card.types'
import { NOTABLE_TYPE, NOTIFICATION_TYPE } from '~/types/enums'
import { getNotableUri } from '~/functions/note'
import { isEnumValue } from '~/functions/common'
import type { RouteLocationRaw } from 'vue-router'

export const useLayoutNotificationCard = () => {
  const api = useApi()
  const toaster = useToaster()
  const { user } = useAuth<true>()

  const isLoading = ref<boolean>(false)

  async function markRead(id: number): Promise<Notification | null> {
    isLoading.value = true

    const result = await handle<Notification>(
      async () => api.notification.markRead(id).then(res => res._data!.data.notification),
    )

    isLoading.value = false

    if (!result.success) {
      return null
    }

    await toaster.success({
      title: 'toast.notification.markRead',
    })

    return result.result
  }

  function isNoteNotification(notification: Notification): boolean {
    return [
      NOTIFICATION_TYPE.NOTE_MENTIONED,
      NOTIFICATION_TYPE.NOTE_REMINDER,
    ].includes(notification.type)
  }

  function getCardVariant(notification: Notification): NotificationCardVariant {
    if ([
      NOTIFICATION_TYPE.POSITION_APPROVAL_REJECTED,
      NOTIFICATION_TYPE.POSITION_CANDIDATE_EVALUATION_CANCELED,
    ].includes(notification.type)) {
      return 'danger'
    }

    if ([
      NOTIFICATION_TYPE.POSITION_APPROVAL_EXPIRED,
      NOTIFICATION_TYPE.POSITION_APPROVAL_CANCELED,
      NOTIFICATION_TYPE.POSITION_CANCELED,
    ].includes(notification.type)) {
      return 'warning'
    }

    if ([
      NOTIFICATION_TYPE.POSITION_APPROVAL_APPROVED,
      NOTIFICATION_TYPE.POSITION_OPENED,
      NOTIFICATION_TYPE.POSITION_REOPENED,
    ].includes(notification.type)) {
      return 'success'
    }

    return 'info'
  }

  function getTranslationKey(notification: Notification): string {
    const key = notification.type.replace(':', '.')
    const { notableType } = notification.data

    if (isNoteNotification(notification) && isEnumValue(NOTABLE_TYPE, notableType)) {
      return `${key}.${notableType}`
    }

    return key
  }

  function getRoute(notification: Notification): RouteLocationRaw | null {
    if ([
      NOTIFICATION_TYPE.POSITION_APPROVAL_REJECTED,
      NOTIFICATION_TYPE.POSITION_APPROVAL_EXPIRED,
    ].includes(notification.type)) {
      const {
        ownerId,
        positionId,
      } = notification.data

      if (user.value.id !== (ownerId as number)) {
        return null
      }

      return `/positions/${positionId}`
    }

    if ([
      NOTIFICATION_TYPE.POSITION_APPROVAL,
      NOTIFICATION_TYPE.POSITION_APPROVAL_REMINDER,
    ].includes(notification.type)) {
      const {
        positionId,
      } = notification.data
      return `/positions/approve/${positionId}`
    }

    if ([
      NOTIFICATION_TYPE.INVITATION_ACCEPTED,
    ].includes(notification.type)) {
      return '/company/users'
    }

    if ([
      NOTIFICATION_TYPE.POSITION_CANDIDATE_EVALUATION_CANCELED,
      NOTIFICATION_TYPE.POSITION_OPENED,
      NOTIFICATION_TYPE.POSITION_CLOSED,
      NOTIFICATION_TYPE.POSITION_CANCELED,
      NOTIFICATION_TYPE.POSITION_REOPENED,
      NOTIFICATION_TYPE.POSITION_APPROVAL_APPROVED,
      NOTIFICATION_TYPE.POSITION_ASSIGNED_AS_RECRUITER,
      NOTIFICATION_TYPE.POSITION_ASSIGNED_AS_HIRING_MANAGER,
    ].includes(notification.type)) {
      const {
        positionId,
      } = notification.data
      return `/positions/${positionId}`
    }

    if ([
      NOTIFICATION_TYPE.POSITION_NEW_CANDIDATE,
      NOTIFICATION_TYPE.POSITION_CANDIDATE_SHARED,
      NOTIFICATION_TYPE.POSITION_CANDIDATE_EVALUATION_REQUESTED,
      NOTIFICATION_TYPE.POSITION_CANDIDATE_EVALUATION_REMINDER,
      NOTIFICATION_TYPE.POSITION_CANDIDATE_EVALUATION_CANCELED,
      NOTIFICATION_TYPE.POSITION_CANDIDATE_EVALUATION_FILLED,
    ].includes(notification.type)) {
      const {
        positionId,
      } = notification.data
      return `/positions/${positionId}/candidates`
    }

    if ([
      NOTIFICATION_TYPE.CANDIDATE_CREATION_ATTACHED,
    ].includes(notification.type)) {
      const {
        candidateId,
      } = notification.data
      return `/candidates/${candidateId}`
    }

    if (isNoteNotification(notification)) {
      const {
        notableType,
        notableId,
      } = notification.data

      if (isEnumValue(NOTABLE_TYPE, notableType)) {
        return getNotableUri(notableType, notableId as number)
      }
    }

    return null
  }

  return {
    isLoading,
    markRead,
    getCardVariant,
    getTranslationKey,
    getRoute,
  }
}
