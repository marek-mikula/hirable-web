<template>
  <SearchItem
    :to="getSearchResultLink(SEARCH_TAB.USERS, hit.id)"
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

    <template #badges>
      <CommonBadge
        variant="info"
        :label="$t(`model.company.roles.${hit.role}`)"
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
        v-if="hit.phone"
        :icon="PhoneIcon"
      >
        <SearchHighlight
          :text="hit.phone"
          :query="query"
        />
      </SearchMeta>
    </template>
  </SearchItem>
</template>

<script setup lang="ts">
import { EnvelopeIcon, PhoneIcon } from '@heroicons/vue/24/outline'
import { getSearchResultLink } from '~/functions/globalSearch'
import type { UserSearchHit } from '~/repositories/resources'
import { SEARCH_TAB } from '~/types/enums'

defineProps<{
  hit: UserSearchHit
  query: string
}>()
</script>
