<template>
  <SearchItem
    :to="getSearchResultLink(SEARCH_TAB.POSITIONS, hit.id)"
    :title="hit.name"
    :query="query"
    :matches="hit.matches"
  >
    <template #media>
      <SearchMediaIcon :icon="BriefcaseIcon" />
    </template>

    <template #badges>
      <PositionState :state="hit.state" />
    </template>

    <template #meta>
      <SearchMeta
        v-if="hit.department"
        v-tooltip="$t('model.position.department')"
        :icon="BuildingOfficeIcon"
      >
        {{ hit.department }}
      </SearchMeta>
      <SearchMeta
        v-tooltip="$t('model.common.owner')"
        :icon="UserIcon"
      >
        {{ hit.owner.fullName }}
      </SearchMeta>
      <SearchMeta
        v-tooltip="$t('page.search.positionCandidatesCount')"
        :icon="UsersIcon"
      >
        {{ hit.positionCandidatesCount }}
      </SearchMeta>
    </template>
  </SearchItem>
</template>

<script setup lang="ts">
import { BriefcaseIcon, BuildingOfficeIcon, UserIcon, UsersIcon } from '@heroicons/vue/24/outline'
import { getSearchResultLink } from '~/functions/globalSearch'
import type { PositionSearchHit } from '~/repositories/resources'
import { SEARCH_TAB } from '~/types/enums'

defineProps<{
  hit: PositionSearchHit
  query: string
}>()
</script>
