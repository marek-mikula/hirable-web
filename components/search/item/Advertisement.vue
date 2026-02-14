<template>
  <SearchItem
    :to="getSearchResultLink(SEARCH_TAB.ADVERTISEMENTS, hit.id, hit.positionId)"
    :title="hit.title"
    :query="query"
    :matches="hit.matches"
  >
    <template #media>
      <SearchMediaIcon :icon="MegaphoneIcon" />
    </template>

    <template #badges>
      <AdvertisementState :advertisement="hit" />
    </template>

    <template #meta>
      <SearchMeta
        v-tooltip="$t('model.advertisement.position')"
        :icon="BriefcaseIcon"
      >
        <SearchHighlight
          :text="hit.position.name"
          :query="query"
        />
      </SearchMeta>
      <SearchMeta
        v-tooltip="$t('model.advertisement.validity')"
        :icon="CalendarDaysIcon"
      >
        <AdvertisementValidityRange :validity="hit" />
      </SearchMeta>
    </template>
  </SearchItem>
</template>

<script setup lang="ts">
import { BriefcaseIcon, CalendarDaysIcon, MegaphoneIcon } from '@heroicons/vue/24/outline'
import { getSearchResultLink } from '~/functions/globalSearch'
import type { AdvertisementSearchHit } from '~/repositories/resources'
import { SEARCH_TAB } from '~/types/enums'

defineProps<{
  hit: AdvertisementSearchHit
  query: string
}>()
</script>
