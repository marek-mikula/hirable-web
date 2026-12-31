<template>
  <div class="group overflow-hidden rounded-card border border-line bg-surface p-3">
    <div class="flex items-start space-x-2">
      <!-- trailing icon if any -->
      <div class="shrink-0">
        <InformationCircleIcon
          v-if="variant === 'info'"
          class="size-5 text-info"
        />
        <ExclamationTriangleIcon
          v-else-if="variant === 'warning'"
          class="size-5 text-warning"
        />
        <XCircleIcon
          v-else-if="variant === 'danger'"
          class="size-5 text-danger"
        />
        <CheckCircleIcon
          v-else-if="variant === 'success'"
          class="size-5 text-success"
        />
      </div>

      <div class="min-w-0 flex-1 space-y-1.5">
        <!-- notification title -->
        <p class="flex-1 flex items-center space-x-2 min-w-0 truncate text-sm font-medium text-content">
          <span
            v-if="!notification.readAt"
            class="block size-2 shrink-0 rounded-full bg-danger"
          />
          <span class="flex-1 truncate">
            {{ $t(`notification.${key}.title`, notification.data) }}
          </span>
        </p>

        <!-- notification text -->
        <p class="text-control text-muted">
          {{ $t(`notification.${key}.message`, notification.data) }}
        </p>

        <!-- notification time -->
        <div class="flex items-center justify-between space-x-2">
          <span
            v-tooltip="$formatter.datetime(notification.createdAt)"
            class="text-xs text-subtle"
          >
            {{ $formatter.fromNow(notification.createdAt) }}
          </span>

          <div class="-my-2.5 flex items-center lg:my-0 lg:gap-2">
            <!-- button to mark notification as read -->
            <button
              v-if="route"
              v-tooltip="$t('common.action.show')"
              type="button"
              class="touch-target inline-flex items-center justify-center rounded-item text-muted hover:text-content lg:invisible lg:group-hover:visible"
              @click="navigateToRoute"
            >
              <ArrowTopRightOnSquareIcon class="size-5" />
            </button>

            <!-- button to mark notification as read -->
            <button
              v-if="!notification.readAt"
              v-tooltip="$t('tooltip.layout.markAsRead')"
              type="button"
              class="touch-target inline-flex items-center justify-center rounded-item text-muted hover:text-content lg:invisible lg:group-hover:visible"
              :disabled="isLoading"
              @click="markNotificationAsRead"
            >
              <CommonSpinner
                v-if="isLoading"
                class="size-5"
              />
              <CheckCircleIcon
                v-else
                class="size-5"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {
  ArrowTopRightOnSquareIcon,
  InformationCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  CheckCircleIcon,
} from '@heroicons/vue/24/outline'
import type { Notification } from '~/repositories/resources'
import type { NotificationCardVariant } from '~/types/components/layout/notification/card.types'
import type { RouteLocationRaw } from 'vue-router'

const props = defineProps<{
  notification: Notification
}>()

const emit = defineEmits<{
  (e: 'markRead', notification: Notification): void
}>()

const {
  isLoading,
  markRead,
  getCardVariant,
  getTranslationKey,
  getRoute,
} = useLayoutNotificationCard()
const { toggleNotificationPanel } = useLayoutNotificationPanel()
const variant = computed<NotificationCardVariant>(() => getCardVariant(props.notification))
const route = computed<RouteLocationRaw | null>(() => getRoute(props.notification))
const key = computed<string>(() => getTranslationKey(props.notification))

async function markNotificationAsRead(): Promise<void> {
  const notification = await markRead(props.notification.id)

  if (notification !== null) {
    emit('markRead', notification)
  }
}

async function navigateToRoute(): Promise<void> {
  await navigateTo(route.value)
  toggleNotificationPanel(false)
}
</script>
