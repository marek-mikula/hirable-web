<template>
  <CommonForm
    id="company-ai-form"
    v-slot="{ isLoading, firstError }"
    class="overflow-hidden rounded-section border border-line bg-surface"
    :handler="handler"
  >
    <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
      <CommonSectionTitle
        :title="$t('page.company.settings.ai.title')"
      />
    </div>
    <div class="px-4.5 pt-2 pb-4.5 grid grid-cols-1 sm:grid-cols-6 gap-4">
      <FormSelect
        v-model="data.aiOutputLanguage"
        class="sm:col-span-3"
        name="aiOutputLanguage"
        :error="firstError('aiOutputLanguage')"
        :label="$t('model.company.aiOutputLanguage')"
        :help="$t('form.help.company.aiOutputLanguage')"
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
import type { Company } from '~/repositories/resources'
import type { UpdateData } from '~/repositories/company/inputs'

const props = defineProps<{
  company: Company
}>()

const emit = defineEmits<{
  (e: 'update', company: Company): void
}>()

const toaster = useToaster()
const api = useApi()
const { user } = useAuth<true>()

const data = ref<Omit<UpdateData, 'keys'>>({
  aiOutputLanguage: props.company.aiOutputLanguage,
})

const options = useLocaleOptions()

const handler: FormHandler = {
  async onSubmit(): Promise<void> {
    const response = await api.company.update(user.value.companyId, {
      keys: ['aiOutputLanguage'],
      ...data.value,
    })

    const company = response._data!.data.company

    // emit update
    emit('update', company)

    await toaster.success({
      title: 'toast.company.update',
    })
  },
}
</script>
