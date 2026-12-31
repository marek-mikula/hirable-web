<template>
  <CommonForm
    :id="formId"
    v-slot="{ isLoading, firstError }"
    :handler="handler"
    class="space-y-3"
  >
    <FormTextarea
      v-model="data.content"
      name="content"
      :placeholder="$t('component.note.placeholder')"
      :maxlength="noteConfig.maxContentLength"
      :error="firstError('content')"
      height="h-24"
      required
    />

    <div
      v-show="optionsOpened"
      class="space-y-3"
    >
      <FormInput
        v-model="remindAt"
        type="datetime-local"
        name="remindAt"
        :label="$t('model.note.remindAt')"
        :hint="$t('component.note.remindAtHint')"
        :error="firstError('remindAt')"
      />

      <FormSearchMultiSelect
        ref="mentionedUsersSelect"
        v-model="data.mentionedUsers"
        name="mentionedUsers"
        :label="$t('model.note.mentionedUsers')"
        :hint="$t('component.note.mentionedUsersHint')"
        :error="firstError('mentionedUsers', true)"
        :searcher="mentionSearcher"
      />
    </div>

    <div class="flex flex-wrap items-center justify-between gap-2">
      <CommonWrapperButton
        class="touch-area inline-flex items-center gap-1 text-sm text-muted hover:text-accent"
        @click="optionsOpened = !optionsOpened"
      >
        <BellIcon class="size-4" />
        <span>{{ $t('component.note.showOptions') }}</span>
        <ChevronUpIcon
          v-if="optionsOpened"
          class="size-4"
        />
        <ChevronDownIcon
          v-else
          class="size-4"
        />
      </CommonWrapperButton>

      <div class="flex items-center gap-2">
        <CommonButton
          v-if="note"
          variant="secondary"
          :size="2"
          :label="$t('common.action.cancel')"
          @click="emit('cancel')"
        />
        <CommonButton
          type="submit"
          variant="primary"
          :size="2"
          :label="$t('common.action.save')"
          :loading="isLoading"
        />
      </div>
    </div>
  </CommonForm>
</template>

<script setup lang="ts">
import { BellIcon, ChevronDownIcon, ChevronUpIcon } from '@heroicons/vue/24/outline'
import type { NoteShow } from '~/repositories/resources'
import type { StoreData } from '~/repositories/note/inputs'
import type { FormHandler } from '~/types/components/common/form.types'
import type { SearchMultiSelectExpose } from '~/types/components/form/searchMultiSelect.types'
import type { SelectSearcher } from '~/types/common'
import type { NOTABLE_TYPE } from '~/types/enums'
import { noteConfig } from '~/config/note'

const props = defineProps<{
  notableType: NOTABLE_TYPE
  notableId: number
  mentionSearcher: SelectSearcher
  note?: NoteShow
}>()

const emit = defineEmits<{
  (e: 'save', note: NoteShow): void
  (e: 'cancel'): void
}>()

const api = useApi()
const toaster = useToaster()
const moment = useMoment()

const data = ref<StoreData>({
  content: props.note?.content ?? null,
  remindAt: null,
  mentionedUsers: props.note?.mentionedUsers.map(user => user.id) ?? [],
})
const remindAt = ref<string | number | null>(props.note?.remindAt ? moment(props.note.remindAt).format(noteConfig.remindAtInputFormat) : null)
const optionsOpened = ref<boolean>(!!props.note?.remindAt || (props.note?.mentionedUsers.length ?? 0) > 0)

const mentionedUsersSelect = useTemplateRef<SearchMultiSelectExpose | null>('mentionedUsersSelect')

const formId = computed<string>(() => `note-form-${props.note?.id ?? 'new'}`)

const handler: FormHandler = {
  async onSubmit(): Promise<void> {
    const payload: StoreData = {
      ...data.value,
      remindAt: remindAt.value ? moment(remindAt.value, noteConfig.remindAtInputFormat).format() : null,
    }

    const response = props.note
      ? await api.note.update(props.notableType, props.notableId, props.note.id, payload)
      : await api.note.store(props.notableType, props.notableId, payload)

    await toaster.success({ title: props.note ? 'toast.note.update' : 'toast.note.store' })

    emit('save', response._data!.data.note)

    if (!props.note) {
      clear()
    }
  },
}

function clear(): void {
  data.value.content = null
  data.value.mentionedUsers = []
  remindAt.value = null
  optionsOpened.value = false
  mentionedUsersSelect.value?.setValue([])
}

onMounted(() => {
  if (props.note) {
    mentionedUsersSelect.value?.setValue(props.note.mentionedUsers.map(user => ({ value: user.id, label: user.label })))
  }
})
</script>
