<template>
  <CommonForm
    id="language-form"
    v-slot="{ isLoading, firstError }"
    class="overflow-hidden rounded-section border border-line bg-surface"
    :handler="handler"
  >
    <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
      <CommonSectionTitle
        :title="$t('page.profile.settings.language.title')"
      />
    </div>
    <div class="px-4.5 pt-2 pb-4.5 grid grid-cols-1 sm:grid-cols-6 gap-4">
      <FormSelect
        v-model="data.language"
        class="sm:col-span-3"
        name="language"
        :error="firstError('language')"
        :label="$t('model.common.language')"
        :options="options"
        hide-search
        disable-empty
      />
    </div>
    <div class="px-4.5 pb-4.5 text-right">
      <CommonButton
        type="submit"
        :label="$t('common.action.save')"
        :loading="isLoading"
      />
    </div>
  </CommonForm>
</template>

<script setup lang="ts">
import type { FormHandler } from '~/types/components/common/form.types'
import type { UpdateData } from '~/repositories/user/inputs'

const toaster = useToaster()
const api = useApi()
const { user, setUser } = useAuth<true>()
const { locale: currentLocale, setLocale } = useI18n()
const moment = useMoment()

const data = ref<Omit<UpdateData, 'keys'>>({
  language: user.value.language,
})

const options = useLocaleOptions()

const handler: FormHandler = {
  async onSubmit(): Promise<void> {
    const response = await api.user.update(user.value.id, {
      keys: ['language'],
      ...data.value,
    })

    const newUser = response._data!.data.user

    // update user model reference
    setUser(newUser)

    await setLocale(newUser.language)
    moment.locale(newUser.language)

    await toaster.success({
      title: 'toast.profile.language.success',
    })
  },
}

// update value in form when user changes the language
// somewhere else
watch(() => currentLocale.value, (val) => {
  data.value.language = val
})
</script>
