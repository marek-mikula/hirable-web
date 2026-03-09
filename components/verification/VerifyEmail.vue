<template>
  <div class="space-y-6 text-center">
    <div
      v-if="state === 'loading'"
      class="flex justify-center"
    >
      <CommonSpinner
        variant="primary"
        size="size-8"
      />
    </div>

    <template v-else>
      <component
        :is="state === 'success' ? CheckCircleIcon : XCircleIcon"
        :class="['mx-auto size-12', state === 'success' ? 'text-green-500' : 'text-red-500']"
      />
      <p class="text-sm text-gray-700">
        {{ $t(state === 'success' ? 'page.verifyEmail.success' : 'page.verifyEmail.invalid') }}
      </p>
      <CommonButton
        :to="isLoggedIn ? '/' : '/login'"
        :label="$t(isLoggedIn ? 'page.verifyEmail.continue' : 'page.verifyEmail.login')"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { CheckCircleIcon, XCircleIcon } from '@heroicons/vue/24/outline'
import { RESPONSE_CODE } from '~/types/enums'

const props = defineProps<{
  token: string
}>()

const api = useApi()
const { user, isLoggedIn, setUser } = useAuth()

const state = ref<'loading' | 'success' | 'error'>('loading')

async function verify(): Promise<void> {
  const result = await handle(() => api.verification.verifyEmail(props.token), (error) => {
    return [
      RESPONSE_CODE.TOKEN_CORRUPTED,
      RESPONSE_CODE.TOKEN_INVALID,
      RESPONSE_CODE.TOKEN_MISSING,
    ].some(code => isJsonResponseError(error, code))
  })

  state.value = result.success ? 'success' : 'error'

  if (result.success && user.value) {
    setUser({ ...user.value, isEmailVerified: true })
  }
}

onMounted(() => {
  void verify()
})
</script>
