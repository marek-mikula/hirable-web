<template>
  <SearchItem
    :to="getSearchResultLink(SEARCH_TAB.CANDIDATES, hit.id)"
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
      <SearchMeta :icon="PhoneIcon">
        <SearchHighlight
          :text="hit.phone"
          :query="query"
        />
      </SearchMeta>
    </template>

    <SearchChips
      v-if="matchedTags.length > 0"
      :items="matchedTags"
      :query="query"
      :icon="HashtagIcon"
    />

    <SearchChips
      v-if="hit.positions.length > 0"
      :items="hit.positions.map(position => position.name)"
      :query="query"
      :icon="BriefcaseIcon"
      variant="primary"
    />
  </SearchItem>
</template>

<script setup lang="ts">
import { BriefcaseIcon, EnvelopeIcon, HashtagIcon, PhoneIcon } from '@heroicons/vue/24/outline'
import { getSearchResultLink, matchesSearchQuery } from '~/functions/globalSearch'
import type { CandidateSearchHit } from '~/repositories/resources'
import { SEARCH_TAB } from '~/types/enums'

const props = defineProps<{
  hit: CandidateSearchHit
  query: string
}>()

const matchedTags = computed<string[]>(() => props.hit.tags.filter(tag => matchesSearchQuery(tag, props.query)))
</script>
