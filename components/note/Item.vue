<template>
  <div class="px-4.5 py-3 space-y-2">
    <div class="flex items-center gap-2">
      <UserAvatar
        :full-name="note.user.fullName"
        size-class="size-7 shrink-0"
        text-class="text-xs"
      />

      <div class="flex-1 min-w-0 text-xs">
        <p class="truncate font-semibold text-content">
          {{ note.user.label }}
        </p>
        <p
          v-tooltip="$formatter.datetime(note.createdAt)"
          class="text-muted"
        >
          {{ $formatter.fromNow(note.createdAt) }}
        </p>
      </div>

      <div
        v-if="!isEditing && (canUpdate || canDelete)"
        class="shrink-0 flex items-center"
      >
        <CommonButton
          v-if="canUpdate"
          v-tooltip="$t('common.action.edit')"
          variant="blank"
          :size="1"
          :icon="PencilIcon"
          @click="isEditing = true"
        />
        <CommonButton
          v-if="canDelete"
          v-tooltip="$t('common.action.delete')"
          variant="blank"
          :size="1"
          :icon="TrashIcon"
          :loading="isDeleting"
          @click="deleteNote"
        />
      </div>
    </div>

    <NoteForm
      v-if="isEditing"
      :notable-type="notableType"
      :notable-id="notableId"
      :mention-searcher="mentionSearcher"
      :note="note"
      @save="onSave"
      @cancel="isEditing = false"
    />

    <template v-else>
      <p class="text-sm text-muted whitespace-pre-line break-words">
        {{ note.content }}
      </p>

      <div
        v-if="showReminder || note.mentionedUsers.length > 0"
        class="flex flex-wrap gap-1"
      >
        <CommonBadge
          v-if="showReminder"
          :variant="note.remindedAt ? 'secondary' : 'warning'"
          :icon="BellIcon"
          :label="note.remindedAt
            ? $t('component.note.reminded', { date: $formatter.datetime(note.remindAt!) })
            : $t('component.note.remindAt', { date: $formatter.datetime(note.remindAt!) })"
        />
        <CommonBadge
          v-for="mentionedUser in note.mentionedUsers"
          :key="mentionedUser.id"
          variant="info"
          :icon="AtSymbolIcon"
          :label="mentionedUser.label"
        />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { AtSymbolIcon, BellIcon, PencilIcon, TrashIcon } from '@heroicons/vue/24/outline'
import type { NoteShow } from '~/repositories/resources'
import type { SelectSearcher } from '~/types/common'
import type { NOTABLE_TYPE } from '~/types/enums'

const props = defineProps<{
  note: NoteShow
  notableType: NOTABLE_TYPE
  notableId: number
  mentionSearcher: SelectSearcher
}>()

const emit = defineEmits<{
  (e: 'update', note: NoteShow): void
  (e: 'delete', note: NoteShow): void
}>()

const policy = usePolicy()
const api = useApi()
const toaster = useToaster()
const modalConfirm = useModalConfirm()
const { t } = useI18n()

const isEditing = ref<boolean>(false)
const isDeleting = ref<boolean>(false)

const canUpdate = computed<boolean>(() => policy.note.update(props.note))
const canDelete = computed<boolean>(() => policy.note.delete(props.note))
const showReminder = computed<boolean>(() => canUpdate.value && props.note.remindAt !== null)

function onSave(note: NoteShow): void {
  isEditing.value = false
  emit('update', note)
}

async function deleteNote(): Promise<void> {
  const confirmed = await modalConfirm.showConfirmModalPromise({
    title: t('modal.note.delete.title'),
    text: t('modal.note.delete.text'),
  })

  if (!confirmed) {
    return
  }

  isDeleting.value = true

  const result = await handle(() => api.note.delete(props.notableType, props.notableId, props.note.id))

  isDeleting.value = false

  if (!result.success) {
    return
  }

  await toaster.success({ title: 'toast.note.delete' })

  emit('delete', props.note)
}
</script>
