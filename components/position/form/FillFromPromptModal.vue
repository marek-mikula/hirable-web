<template>
  <CommonModal
    width="xl"
    :open="open"
    :title="$t('page.position.create.fillFromPrompt')"
    :title-icon="PencilIcon"
    @close="emit('close')"
    @hidden="clearForm"
  >
    <template #content>
      <CommonForm
        id="position-fill-from-prompt-form"
        v-slot="{ isLoading, firstError }"
        :handler="handler"
        class="divide-y divide-gray-200"
      >
        <div class="p-4 space-y-3">
          <FormTextarea
            v-model="prompt"
            name="prompt"
            height="h-100"
            :error="firstError('prompt')"
            :label="$t('common.ai.prompt')"
            :maxlength="2500"
            required
          />
        </div>

        <div class="p-4 flex items-center justify-between space-x-2">
          <CommonButton
            variant="secondary"
            :label="$t('common.action.close')"
            @click="emit('close')"
          />
          <CommonButton
            type="submit"
            variant="primary"
            :label="$t('common.action.confirm')"
            :loading="isLoading"
          />
        </div>
      </CommonForm>
    </template>
  </CommonModal>
</template>

<script setup lang="ts">
import { PencilIcon } from '@heroicons/vue/24/outline'
import type { FormHandler } from '~/types/components/common/form.types'
import type { GeneratedPosition } from '~/repositories/resources'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'fill', position: GeneratedPosition): void
}>()
const api = useApi()
const toaster = useToaster()

const prompt = ref<string | null>(null)

const handler: FormHandler = {
  async onSubmit(): Promise<void> {
    const response = await api.position.generateFromPrompt(prompt.value!)

    await toaster.success({
      title: 'toast.position.fillFromPrompt',
    })

    emit('fill', response._data!.data.position)
  },
}

function clearForm(): void {
  prompt.value = null
}
</script>
