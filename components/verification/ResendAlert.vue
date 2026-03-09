<template>
  <CommonAlert
    variant="warning"
    :title="$t('component.verification.title')"
    :actions="actions"
    static
  >
    <template #description>
      {{ $t('component.verification.description', { email }) }}
    </template>
  </CommonAlert>
</template>

<script setup lang="ts">
import type { AlertAction } from '~/types/components/common/alert.types'
import { RESPONSE_CODE } from '~/types/enums'

const props = defineProps<{
  email: string
}>()

const api = useApi()
const toaster = useToaster()

const isResending = ref<boolean>(false)

const actions = computed<AlertAction[]>(() => [{
  label: 'component.verification.resend',
  loading: isResending.value,
  handler: resend,
}])

async function resend(): Promise<void> {
  isResending.value = true

  const result = await handle(() => api.verification.resendEmail({ email: props.email }), async (error) => {
    if (!isJsonResponseError(error, RESPONSE_CODE.VERIFICATION_ALREADY_REQUESTED)) {
      return false
    }

    await toaster.error({ title: 'toast.verification.alreadyRequested' })

    return true
  })

  isResending.value = false

  if (result.success) {
    await toaster.success({ title: 'toast.verification.resent' })
  }
}
</script>
