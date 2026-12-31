<template>
  <CommonDropdown>
    <template #button="{ open }">
      <CommonButton
        v-tooltip="$t('model.positionCandidate.priority')"
        :variant="hasPriority ? 'warningOutline' : 'secondary'"
        :size="1"
        :icon="FireIcon"
        :label="positionCandidatePriorityMarks[positionCandidate.priority]"
        :aria-label="`${$t('model.positionCandidate.priority')}: ${$t(`model.positionCandidate.priorities.${positionCandidate.priority}`)}`"
        :loading="loading"
        @click="open"
      />
    </template>

    <template #list="{ close }">
      <CommonDropdownMenu width="w-44">
        <template #menu1>
          <CommonDropdownButton
            v-for="priority in getEnumValues(POSITION_CANDIDATE_PRIORITY)"
            :key="priority"
            :active="positionCandidate.priority === priority"
            @click="close(() => setPriority(priority))"
          >
            <span class="inline-flex w-8 shrink-0 items-center gap-0.5 font-bold text-warning">
              <template v-if="priority !== POSITION_CANDIDATE_PRIORITY.NONE">
                <FireIcon class="size-3.5 shrink-0" />
                {{ positionCandidatePriorityMarks[priority] }}
              </template>
            </span>
            {{ $t(`model.positionCandidate.priorities.${priority}`) }}
          </CommonDropdownButton>
        </template>
      </CommonDropdownMenu>
    </template>
  </CommonDropdown>
</template>

<script setup lang="ts">
import { FireIcon } from '@heroicons/vue/24/outline'
import { POSITION_CANDIDATE_PRIORITY } from '~/types/enums'
import { positionCandidatePriorityMarks } from '~/config/icons'
import { getEnumValues } from '~/functions/common'
import type { PositionCandidate, PositionShow } from '~/repositories/resources'

const props = defineProps<{
  position: PositionShow
  positionCandidate: PositionCandidate
  disabled: boolean
}>()

const emit = defineEmits<{
  (e: 'update', positionCandidate: PositionCandidate): void
}>()

const toaster = useToaster()
const api = useApi()

const loading = ref<boolean>(false)

const hasPriority = computed<boolean>(() => props.positionCandidate.priority !== POSITION_CANDIDATE_PRIORITY.NONE)

async function setPriority(priority: POSITION_CANDIDATE_PRIORITY): Promise<void> {
  if (priority === props.positionCandidate.priority) {
    return
  }

  loading.value = true

  const result = await handle<PositionCandidate>(() => api.positionCandidate.setPriority(
    props.position.id,
    props.positionCandidate.id,
    priority,
  ).then(res => res._data!.data.positionCandidate))

  loading.value = false

  if (!result.success) {
    return
  }

  await toaster.success({
    title: 'toast.position.candidate.priority',
  })

  emit('update', result.result)
}
</script>
