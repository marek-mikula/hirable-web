<template>
  <nav>
    <ul
      role="list"
      class="flex items-center overflow-auto scrollbar-hidden space-x-1 sm:space-x-0 sm:space-y-1 sm:block"
    >
      <li
        v-for="item in navigation"
        :key="item.route"
        class="whitespace-nowrap sm:whitespace-normal"
      >
        <NuxtLink
          :to="item.to"
          :class="[isRoute(item.route) ? 'bg-accent-surface text-accent' : 'text-muted hover:text-accent', 'group flex min-h-11 items-center gap-x-2 rounded-control p-2 text-sm font-medium lg:min-h-0']"
        >
          <component
            :is="item.icon"
            class="size-5 shrink-0"
          />
          {{ $t(item.label) }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import {
  InformationCircleIcon,
  KeyIcon,
  Cog6ToothIcon,
} from '@heroicons/vue/24/outline'

const navigation = [
  {
    label: 'page.profile.information.title',
    to: '/profile',
    icon: InformationCircleIcon,
    route: 'profile',
  },
  {
    label: 'page.profile.settings.title',
    to: '/profile/settings',
    icon: Cog6ToothIcon,
    route: 'profile-settings',
  },
  {
    label: 'page.profile.privacy.title',
    to: '/profile/privacy',
    icon: KeyIcon,
    route: 'profile-privacy',
  },
]
</script>
