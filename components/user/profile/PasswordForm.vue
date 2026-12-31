<template>
  <CommonForm
    id="password-form"
    v-slot="{ isLoading, firstError }"
    class="overflow-hidden rounded-section border border-line bg-surface"
    :handler="handler"
  >
    <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
      <CommonSectionTitle
        :title="$t('page.profile.privacy.password.title')"
      />
      <p class="mt-1 text-sm text-muted">
        {{ $t('form.hint.user.password') }}
      </p>
    </div>
    <div class="px-4.5 pt-2 pb-4.5 grid grid-cols-1 sm:grid-cols-6 gap-4">
      <FormInput
        v-model="data.oldPassword"
        type="password"
        class="sm:col-span-3"
        name="oldPassword"
        :error="firstError('oldPassword')"
        :label="$t('model.user.currentPassword')"
        required
      />

      <FormInput
        v-model="data.password"
        type="password"
        class="sm:col-span-3"
        name="password"
        autocomplete="new-password"
        :error="firstError('password')"
        :label="$t('model.user.newPassword')"
        required
      />

      <FormInput
        v-model="data.passwordConfirm"
        type="password"
        class="sm:col-span-3"
        name="passwordConfirm"
        autocomplete="new-password"
        :error="firstError('passwordConfirm')"
        :label="$t('model.user.passwordConfirm')"
        required
      />
    </div>
    <div class="px-4.5 pb-4.5 text-right">
      <CommonButton
        type="submit"
        :label="$t('common.action.update')"
        :loading="isLoading"
        :disabled="! data.password || ! data.oldPassword || ! data.passwordConfirm"
      />
    </div>
  </CommonForm>
</template>

<script setup lang="ts">
import type { FormHandler } from '~/types/components/common/form.types'
import { RESPONSE_CODE } from '~/types/enums'
import type { UpdateData } from '~/repositories/user/inputs'

const { user } = useAuth<true>()
const toaster = useToaster()
const api = useApi()

const data = ref<Omit<UpdateData, 'keys'>>({
  password: null,
  oldPassword: null,
  passwordConfirm: null,
})

const handler: FormHandler = {
  async onSubmit(): Promise<void> {
    await api.user.update(user.value.id, {
      keys: ['password'],
      ...data.value,
    })

    data.value.password = null
    data.value.oldPassword = null
    data.value.passwordConfirm = null

    await toaster.success({
      title: 'toast.profile.password.success',
    })
  },
  async onError(response): Promise<boolean> {
    if (response._data!.code === RESPONSE_CODE.CLIENT_ERROR) {
      await toaster.error({
        title: 'toast.profile.password.samePassword',
      })

      return true
    }

    return false
  },
}
</script>
