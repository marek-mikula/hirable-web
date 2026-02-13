<template>
  <div class="space-y-3 lg:space-y-4">
    <template v-if="overview && activeTab">
      <SearchTabs
        :query="query"
        :counts="overview.counts"
        :active-tab="activeTab"
      />

      <KeepAlive :max="5">
        <SearchResults
          :key="`${query}-${activeTab}`"
          :query="query"
          :tab="activeTab"
        />
      </KeepAlive>
    </template>

    <CommonAlert
      v-else
      static
      :title="$t('page.search.empty.title')"
    >
      <template #description>
        {{ $t('page.search.empty.hint') }}
      </template>
    </CommonAlert>

    <ClientOnly>
      <teleport to="#page-title">
        <LayoutPageTitle
          :title="$t('page.search.title', { query })"
          :icon="MagnifyingGlassIcon"
        />
      </teleport>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'
import { searchConfig } from '~/config/search'
import { isEnumValue } from '~/functions/common'
import { getSearchResultLink, resolveSearchTab } from '~/functions/globalSearch'
import { SEARCH_TAB } from '~/types/enums'
import type { SearchOverview } from '~/repositories/resources'

definePageMeta({
  layout: 'app',
  middleware: 'auth',
  validate(route) {
    return typeof route.query.q === 'string' && route.query.q.trim().length >= searchConfig.minQueryLength
  },
})

const route = useRoute()
const { t } = useI18n()
const api = useApi()
const query = useRouteQuery<string>('q')
const requestedTab = useRouteQuery<SEARCH_TAB | null>('tab', value => isEnumValue(SEARCH_TAB, value) ? value : null)

const { data: overview, error } = await useAsyncData(
  'search-overview',
  () => api.search.overview(query.value).then(response => response._data!.data.overview),
  { watch: [query] },
)

if (error.value) {
  throw createError({ ...error.value, fatal: true })
}

await redirectToResult(overview.value)

useHead({
  title: () => t('page.search.title', { query: route.query.q }),
})

const activeTab = computed<SEARCH_TAB | null>(() => overview.value
  ? resolveSearchTab(query.value, overview.value.counts, requestedTab.value)
  : null)

async function redirectToResult(searchOverview: SearchOverview | undefined): Promise<void> {
  if (searchOverview?.redirect) {
    const { tab, id, positionId } = searchOverview.redirect
    await navigateTo(getSearchResultLink(tab, id, positionId), { replace: true })
  }
}

watch(overview, redirectToResult)
</script>
