<template>
  <CommonDropdown>
    <template #button="{ open }">
      <button
        type="button"
        class="touch-target flex items-center justify-center rounded-control border border-strong bg-surface text-content hover:bg-raised lg:h-8 lg:px-3"
        @click="open"
      >
        <!-- user icon which is shown on smaller screens -->
        <UserIcon class="lg:hidden size-5" />

        <!-- user name which is shown on larger screens -->
        <span class="hidden lg:flex lg:items-center space-x-1">
          <span class="text-control font-medium">
            {{ _.truncate(user.fullName, { length: 40 }) }}
          </span>
        </span>
      </button>
    </template>

    <template #list="{ close }">
      <div
        class="floating-panel w-44 divide-y divide-strong focus:outline-hidden"
        role="menu"
        tabindex="-1"
      >
        <div
          class="p-1.25"
          role="none"
        >
          <NuxtLink
            :to="'/profile'"
            :class="[isRoute('profile') ? 'bg-raised text-content' : 'text-muted hover:bg-raised hover:text-content', 'flex min-h-11 w-full items-center gap-2 rounded-item px-2.5 py-2 text-left text-control lg:min-h-0']"
            role="menuitem"
            tabindex="-1"
            @click="close()"
          >
            <UserCircleIcon class="size-4 shrink-0" />
            {{ $t('page.profile.title') }}
          </NuxtLink>
          <NuxtLink
            :to="'/company'"
            :class="[isRoute('company') ? 'bg-raised text-content' : 'text-muted hover:bg-raised hover:text-content', 'flex min-h-11 w-full items-center gap-2 rounded-item px-2.5 py-2 text-left text-control lg:min-h-0']"
            role="menuitem"
            tabindex="-1"
            @click="close()"
          >
            <UserGroupIcon class="size-4 shrink-0" />
            {{ $t('page.company.title') }}
          </NuxtLink>
        </div>

        <div
          class="p-1.25"
          role="none"
        >
          <CommonLoader
            v-if="isLoading"
            class="block w-full px-2.5 py-2 text-left text-control text-muted"
          />
          <form
            v-else
            method="POST"
            action="#"
            role="none"
            @submit.prevent="logout"
          >
            <button
              type="submit"
              class="flex min-h-11 w-full items-center gap-2 rounded-item px-2.5 py-2 text-left text-control lg:min-h-0 text-muted hover:bg-raised hover:text-content"
              role="menuitem"
              tabindex="-1"
            >
              <ArrowLeftStartOnRectangleIcon class="size-4 shrink-0" />
              {{ $t('layout.menu.logout') }}
            </button>
          </form>
        </div>
      </div>
    </template>
  </CommonDropdown>
</template>

<script setup lang="ts">
import _ from 'lodash'
import {
  UserIcon,
  UserGroupIcon,
  ArrowLeftStartOnRectangleIcon,
  UserCircleIcon,
} from '@heroicons/vue/24/outline'

const { user, logoutUser } = useAuth<true>()
const api = useApi()
const toaster = useToaster()

const isLoading = ref<boolean>(false)

async function logout(): Promise<void> {
  isLoading.value = true

  await handle(async () => {
    await api.auth.logout()

    await navigateTo({
      path: '/login',
      query: {
        afterLogout: 1,
      },
    })

    await toaster.success({
      title: 'toast.logout',
    })

    // logout user after the redirect to
    // login, because otherwise some things
    // like watchers and computed refs
    // can behave weird, because we unset
    // the user from the state
    //
    // also some watchers can still trigger
    // some requests with useAsyncData, so
    // we wait 500 ms
    window.setTimeout(logoutUser, 500)
  })

  isLoading.value = false
}
</script>
