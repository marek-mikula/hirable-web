<template>
  <SearchItem
    :to="getSearchResultLink(SEARCH_TAB.CONTACTS, hit.id)"
    :title="hit.fullName"
    :query="query"
    :matches="hit.matches"
  >
    <template #media>
      <UserAvatar
        :full-name="hit.fullName"
        size-class="size-10"
        text-class="text-sm"
      />
    </template>

    <template #meta>
      <SearchMeta :icon="EnvelopeIcon">
        <SearchHighlight
          :text="hit.email"
          :query="query"
        />
      </SearchMeta>
      <SearchMeta
        v-if="hit.companyName"
        :icon="BuildingOfficeIcon"
      >
        <SearchHighlight
          :text="hit.companyName"
          :query="query"
        />
      </SearchMeta>
    </template>
  </SearchItem>
</template>

<script setup lang="ts">
import { BuildingOfficeIcon, EnvelopeIcon } from '@heroicons/vue/24/outline'
import { getSearchResultLink } from '~/functions/globalSearch'
import type { CompanyContactSearchHit } from '~/repositories/resources'
import { SEARCH_TAB } from '~/types/enums'

defineProps<{
  hit: CompanyContactSearchHit
  query: string
}>()
</script>
