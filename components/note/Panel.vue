<template>
  <div class="overflow-hidden bg-white shadow-xs rounded-md border border-gray-200 divide-y divide-gray-200">
    <div class="p-3 flex items-center gap-2 bg-gray-100">
      <h2 class="flex-1 min-w-0 truncate font-semibold text-gray-900">
        {{ $t('model.note.title') }}
      </h2>
      <CommonBadge
        v-if="notes.length > 0"
        variant="secondary"
        :label="String(notes.length)"
      />
    </div>

    <div class="p-3">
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
      class="p-4 text-center text-sm text-gray-500"
    >
      {{ $t('component.note.empty') }}
    </p>

    <div
      v-else
      class="divide-y divide-gray-200"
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
