<template>
  <div class="space-y-3 lg:space-y-4">
    <div class="divide-y divide-gray-200 rounded-md bg-white ring-1 ring-gray-200">
      <NuxtLink
        v-for="hit in results?.data ?? []"
        :key="hit.id"
        :to="getSearchResultLink(tab, hit.id, 'positionId' in hit ? hit.positionId : null)"
        class="block p-3 lg:p-4 hover:bg-gray-50"
      >
        <SearchItemCandidate
          v-if="tab === SEARCH_TAB.CANDIDATES"
          :hit="hit as CandidateSearchHit"
          :query="query"
        />
        <SearchItemPosition
          v-else-if="tab === SEARCH_TAB.POSITIONS"
          :hit="hit as PositionSearchHit"
          :query="query"
        />
        <SearchItemAdvertisement
          v-else-if="tab === SEARCH_TAB.ADVERTISEMENTS"
          :hit="hit as AdvertisementSearchHit"
          :query="query"
        />
        <SearchItemUser
          v-else-if="tab === SEARCH_TAB.USERS"
          :hit="hit as UserSearchHit"
          :query="query"
        />
        <SearchItemContact
          v-else
          :hit="hit as CompanyContactSearchHit"
          :query="query"
        />
      </NuxtLink>
    </div>

    <div
      v-if="hasMore"
      class="flex justify-center"
    >
      <CommonButton
        variant="secondary"
        :label="$t('page.search.loadMore')"
        :loading="isLoadingMore"
        @click="loadMore"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { getSearchResultLink } from '~/functions/globalSearch'
import { SEARCH_TAB } from '~/types/enums'
import type {
  AdvertisementSearchHit,
  CandidateSearchHit,
  CompanyContactSearchHit,
  PositionSearchHit,
  UserSearchHit,
} from '~/repositories/resources'

const props = defineProps<{
  query: string
  tab: SEARCH_TAB
}>()

const api = useApi()

const { data: results, error } = await useAsyncData(
  `search-results-${props.tab}-${props.query}`,
  () => api.search.results(props.query, props.tab, 1).then(response => response._data!.data.results),
)

if (error.value) {
  throw createError({ ...error.value, fatal: true })
}

const isLoadingMore = ref<boolean>(false)

const hasMore = computed<boolean>(() => results.value !== undefined && results.value.meta.currentPage < results.value.meta.lastPage)

async function loadMore(): Promise<void> {
  if (!results.value) {
    return
  }

  isLoadingMore.value = true

  const loaded = await handle(() => api.search.results(props.query, props.tab, results.value!.meta.currentPage + 1))

  if (loaded.success) {
    const nextPage = loaded.result._data!.data.results
    results.value.data.push(...nextPage.data)
    results.value.meta = nextPage.meta
  }

  isLoadingMore.value = false
}
</script>
