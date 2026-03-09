<template>
  <div class="space-y-3">
    <p class="text-sm text-gray-500">
      {{ $t('component.candidate.score.failed') }}
    </p>
    <CommonButton
      v-if="!disableRetry && policy.positionCandidate.retryScore(positionCandidate, position)"
      variant="secondary"
      :icon="ArrowPathIcon"
      :label="$t('component.candidate.score.retry')"
      :loading="isRetrying"
      @click="retry"
    />
  </div>
</template>

<script lang="ts" setup>
import { ArrowPathIcon } from '@heroicons/vue/24/outline'
import type { PositionCandidate, PositionShow } from '~/repositories/resources'

const props = defineProps<{
  position: PositionShow
  positionCandidate: PositionCandidate
  disableRetry?: boolean
}>()

const emit = defineEmits<{
  (e: 'retry', positionCandidate: PositionCandidate): void
}>()

const api = useApi()
const policy = usePolicy()
const toaster = useToaster()

const isRetrying = ref<boolean>(false)

async function retry(): Promise<void> {
  isRetrying.value = true

  const result = await handle(() => api.positionCandidate.retryScore(props.position.id, props.positionCandidate.id)
    .then(response => response._data!.data.positionCandidate))

  isRetrying.value = false

  if (!result.success) {
    return
  }

  await toaster.success({ title: 'toast.position.candidate.retryScore' })

  emit('retry', result.result)
}
</script>
