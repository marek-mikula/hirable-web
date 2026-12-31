<template>
  <div class="overflow-hidden rounded-section border border-line bg-surface">
    <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
      <CommonSectionTitle
        class="flex-1"
        :title="$t('model.note.title')"
      />
      <CommonBadge
        v-if="notes.length > 0"
        variant="secondary"
        :label="String(notes.length)"
      />
    </div>

    <div class="px-4.5 py-1.75">
      <NoteForm
        :notable-type="notableType"
        :notable-id="notableId"
        :mention-searcher="mentionSearcher"
        @save="onStore"
      />
    </div>

    <div
      v-if="isLoading"
      class="p-4 flex justify-center"
    >
      <CommonSpinner
        variant="primary"
        size="size-6"
      />
    </div>

    <p
      v-else-if="notes.length === 0"
      class="p-4 text-center text-sm text-muted"
    >
      {{ $t('component.note.empty') }}
    </p>

    <div
      v-else
      class="divide-y divide-line"
    >
      <NoteItem
        v-for="note in notes"
        :key="note.id"
        :note="note"
        :notable-type="notableType"
        :notable-id="notableId"
        :mention-searcher="mentionSearcher"
        @update="onUpdate"
        @delete="onDelete"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NoteShow } from '~/repositories/resources'
import type { SelectSearcher } from '~/types/common'
import type { NOTABLE_TYPE } from '~/types/enums'

const props = defineProps<{
  notableType: NOTABLE_TYPE
  notableId: number
  mentionSearcher: SelectSearcher
}>()

const api = useApi()

const notes = ref<NoteShow[]>([])
const isLoading = ref<boolean>(false)

async function fetchNotes(): Promise<void> {
  isLoading.value = true

  const result = await handle<NoteShow[]>(() => api.note.index(props.notableType, props.notableId)
    .then(response => response._data!.data.notes))

  isLoading.value = false

  if (result.success) {
    notes.value = result.result
  }
}

function onStore(note: NoteShow): void {
  notes.value = [note, ...notes.value]
}

function onUpdate(note: NoteShow): void {
  notes.value = notes.value.map(item => item.id === note.id ? note : item)
}

function onDelete(note: NoteShow): void {
  notes.value = notes.value.filter(item => item.id !== note.id)
}

onMounted(() => {
  void fetchNotes()
})
</script>
