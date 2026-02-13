<template>
  <div>
    <div>
      <CandidateDetailTabs
        :candidate="candidate"
        :tab="currentRoute"
        class="mb-3 lg:mb-4"
      />
      <NuxtPage
        :candidate="candidate"
        keepalive
        @update="onUpdate"
      />
    </div>

    <ClientOnly>
      <teleport to="#page-title">
        <LayoutPageTitle
          :title="candidate.fullName"
          :icon="UsersIcon"
        >
          <template #after>
            <div class="mt-1 flex flex-col sm:mt-0 sm:flex-row sm:flex-wrap sm:space-x-4">
              <div class="mt-2 flex items-center text-sm">
                <AtSymbolIcon class="mr-1.5 size-5 shrink-0 text-gray-400" />
                <CommonClipboard :value="candidate.email" />
              </div>
              <div class="mt-2 flex items-center text-sm">
                <PhoneIcon class="mr-1.5 size-5 shrink-0 text-gray-400" />
                <CommonClipboard :value="candidate.phone" />
              </div>
              <div
                v-if="candidate.linkedinUsername"
                class="mt-2 flex items-center text-sm"
              >
                <IconLinkedIn class="mr-1.5 size-4 shrink-0 text-gray-400" />
                <CommonClipboard
                  :value="candidate.linkedin!"
                  :label="candidate.linkedinUsername"
                />
              </div>
            </div>
          </template>

          <template #actions>
            <CommonButton
              v-if="policy.candidate.assignToPosition(candidate)"
              v-tooltip="$t('modal.position.candidate.store.title')"
              variant="secondary"
              :icon="LinkIcon"
              @click="positionCandidateStoreModal?.open()"
            />
          </template>
        </LayoutPageTitle>
      </teleport>
    </ClientOnly>

    <LazyPositionCandidateStoreModal
      v-if="policy.candidate.assignToPosition(candidate)"
      ref="positionCandidateStoreModal"
      :candidate="candidate"
      @create="onPositionCandidateCreated"
    />
  </div>
</template>

<script setup lang="ts">
import { UsersIcon, AtSymbolIcon, PhoneIcon, LinkIcon } from '@heroicons/vue/24/outline'
import type { CandidateShow } from '~/repositories/resources'
import type { PositionCandidateStoreModalExpose } from '~/types/components/position/candidate/storeModal.types'
import { CANDIDATE_DETAIL_TAB } from '~/types/enums'

definePageMeta({
  layout: 'app',
  middleware: 'auth',
})

const { appName } = useAppConfig()
const api = useApi()
const id = useRouteParam<number>('id', val => parseInt(val))
const route = useRoute()
const policy = usePolicy()

const { data: candidate } = await useRequiredAsyncData<CandidateShow>(
  () => `candidate-detail-${id.value}`,
  () => api.candidate.show(id.value).then(response => response._data!.data.candidate),
)

useHead({
  titleTemplate: '%s %separator %candidate %separator %siteName',
  templateParams: {
    separator: '·',
    candidate: candidate.value.fullName,
    siteName: appName,
  },
})

const currentRoute = ref<CANDIDATE_DETAIL_TAB>(CANDIDATE_DETAIL_TAB.DETAIL)

const positionCandidateStoreModal = useTemplateRef<PositionCandidateStoreModalExpose>('positionCandidateStoreModal')

function onUpdate(newCandidate: CandidateShow): void {
  candidate.value = newCandidate
}

async function onPositionCandidateCreated(): Promise<void> {
  await refreshNuxtData()
}

watch(() => route.name, (routeName) => {
  if (routeName === 'candidates-id-positions') {
    currentRoute.value = CANDIDATE_DETAIL_TAB.POSITIONS
  }
  else if (routeName === 'candidates-id-history') {
    currentRoute.value = CANDIDATE_DETAIL_TAB.HISTORY
  }
  else if (routeName === 'candidates-id-evaluation') {
    currentRoute.value = CANDIDATE_DETAIL_TAB.EVALUATION
  }
  else {
    currentRoute.value = CANDIDATE_DETAIL_TAB.DETAIL
  }
}, { immediate: true })
</script>
