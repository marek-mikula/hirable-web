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
          :class="[isRoute(item.route) ? 'bg-primary-50 text-primary-600' : 'text-gray-700 hover:text-primary-600', 'group flex items-center gap-x-2 rounded-md p-2 text-sm font-medium focus-visible:outline-0 focus-visible:ring focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-600']"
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
