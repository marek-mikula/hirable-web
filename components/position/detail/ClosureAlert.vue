<template>
  <CommonAlert
    v-if="position.state === POSITION_STATE.CLOSED"
    :title="$t('page.position.detail.closed', { date: closedAt })"
    variant="secondary"
    static
  />

  <CommonAlert
    v-else-if="position.state === POSITION_STATE.CANCELED"
    :title="$t('page.position.detail.canceled', { date: closedAt })"
    variant="danger"
    static
  >
    <template
      v-if="position.cancelReason"
      #description
    >
      <p class="whitespace-pre-line">
        {{ $t('model.position.cancelReason') }}: {{ position.cancelReason }}
      </p>
    </template>
  </CommonAlert>
</template>

<script setup lang="ts">
import type { PositionShow } from '~/repositories/resources'
import { POSITION_STATE } from '~/types/enums'

const props = defineProps<{
  position: PositionShow
}>()

const formatter = useFormatter()

const closedAt = computed<string>(() => props.position.closedAt ? formatter.date(props.position.closedAt) : '-')
</script>
