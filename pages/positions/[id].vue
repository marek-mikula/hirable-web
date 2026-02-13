<template>
  <div>
    <div>
      <PositionDetailClosureAlert
        :position="position"
        class="mb-3 lg:mb-4"
      />
      <PositionDetailTabs
        :position="position"
        :tab="currentRoute"
        class="mb-3 lg:mb-4"
      />
      <NuxtPage
        :position="position"
        :keepalive="route.meta.keepalive ?? true"
        @update="onUpdate"
      />
    </div>

    <ClientOnly>
      <teleport to="#page-title">
        <LayoutPageTitle
          :title="position.name"
          :icon="BriefcaseIcon"
          :subtitle="[position.field?.label, position.department].filter(item => !!item).join(' · ')"
        >
          <template #afterTitle>
            <PositionState :state="position.state" />
          </template>

          <template #actions>
            <PositionDetailStateButtons
              :position="position"
              @update="onStateUpdate"
            />
            <PositionDetailShareDropdown :position="position" />
            <CommonButton
              v-if="policy.positionCandidate.store(position)"
              v-tooltip="$t('modal.position.candidate.store.title')"
              variant="secondary"
              :icon="LinkIcon"
              @click="positionCandidateStoreModal?.open()"
            />
            <CommonButton
              v-if="policy.position.duplicate(position)"
              v-tooltip="$t('common.action.duplicate')"
              variant="secondary"
              :icon="DocumentDuplicateIcon"
              :loading="duplicating"
              @click="duplicate"
            />
          </template>
        </LayoutPageTitle>
      </teleport>
    </ClientOnly>

    <LazyPositionCandidateStoreModal
      v-if="policy.positionCandidate.store(position)"
      ref="positionCandidateStoreModal"
      :position="position"
      @create="onPositionCandidateCreated"
    />
  </div>
</template>

<script setup lang="ts">
import { BriefcaseIcon, DocumentDuplicateIcon, LinkIcon } from '@heroicons/vue/24/outline'
import type { PositionShow } from '~/repositories/resources'
import type { PositionCandidateStoreModalExpose } from '~/types/components/position/candidate/storeModal.types'
import { POSITION_DETAIL_TAB } from '~/types/enums'

definePageMeta({
  layout: 'app',
  middleware: 'auth',
})

const { appName } = useAppConfig()
const api = useApi()
const id = useRouteParam<number>('id', val => parseInt(val))
const route = useRoute()
const toaster = useToaster()
const policy = usePolicy()

const { data: position } = await useRequiredAsyncData<PositionShow>(
  () => `position-detail-${id.value}`,
  () => api.position.show(id.value).then(response => response._data!.data.position),
)

if (!policy.position.showDetail(position.value)) {
  throw createError({ status: 403, fatal: true })
}

useHead({
  titleTemplate: '%s %separator %position %separator %siteName',
  templateParams: {
    separator: '·',
    position: position.value.name,
    siteName: appName,
  },
})

const currentRoute = ref<POSITION_DETAIL_TAB>(POSITION_DETAIL_TAB.DETAIL)
const duplicating = ref<boolean>(false)

const positionCandidateStoreModal = useTemplateRef<PositionCandidateStoreModalExpose>('positionCandidateStoreModal')

function onUpdate(newPosition: PositionShow): void {
  position.value = newPosition
}

async function onStateUpdate(): Promise<void> {
  await refreshNuxtData()
}

async function onPositionCandidateCreated(): Promise<void> {
  await refreshNuxtData()
}

async function duplicate(): Promise<void> {
  duplicating.value = true

  const result = await handle(() => api.position.duplicate(position.value.id).then(res => res._data!.data.id))

  duplicating.value = false

  if (!result.success) {
    return
  }

  await toaster.success({
    title: 'toast.position.duplicate',
  })

  await navigateTo(`/positions/edit/${result.result}`)
}

watch(() => route.name, (routeName) => {
  if (routeName === 'positions-id-candidates') {
    currentRoute.value = POSITION_DETAIL_TAB.CANDIDATES
  }
  else if (String(routeName).startsWith('positions-id-advertisements')) {
    currentRoute.value = POSITION_DETAIL_TAB.ADVERTISEMENTS
  }
  else if (routeName === 'positions-id-statistics') {
    currentRoute.value = POSITION_DETAIL_TAB.STATISTICS
  }
  else {
    currentRoute.value = POSITION_DETAIL_TAB.DETAIL
  }
}, { immediate: true })
</script>
