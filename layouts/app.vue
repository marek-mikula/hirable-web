<template>
  <div class="h-screen flex flex-nowrap">
    <!-- left side menu for smaller screens -->
    <TransitionRoot
      as="template"
      :show="menuShown"
    >
      <Dialog
        as="div"
        class="relative z-50 lg:hidden"
        @close="menuShown = false"
      >
        <!-- backdrop for sidebar -->
        <TransitionChild
          as="template"
          enter="transition-opacity ease-linear duration-300"
          enter-from="opacity-0"
          enter-to="opacity-100"
          leave="transition-opacity ease-linear duration-300"
          leave-from="opacity-100"
          leave-to="opacity-0"
        >
          <div class="fixed inset-0 bg-scrim/70 backdrop-blur-xs" />
        </TransitionChild>

        <div class="fixed inset-0 flex">
          <TransitionChild
            as="template"
            enter="transition ease-in-out duration-300 transform"
            enter-from="-translate-x-full"
            enter-to="translate-x-0"
            leave="transition ease-in-out duration-300 transform"
            leave-from="translate-x-0"
            leave-to="-translate-x-full"
          >
            <DialogPanel class="relative mr-16 flex w-full max-w-xs flex-1 border-r border-strong">
              <!-- close button to close sidebar -->
              <TransitionChild
                as="template"
                enter="ease-in-out duration-300"
                enter-from="opacity-0"
                enter-to="opacity-100"
                leave="ease-in-out duration-300"
                leave-from="opacity-100"
                leave-to="opacity-0"
              >
                <div class="absolute left-full top-0 flex w-16 justify-center pt-5">
                  <button
                    type="button"
                    class="-mt-2.5 flex size-11 items-center justify-center rounded-control text-content hover:bg-raised"
                    :aria-label="$t('common.action.close')"
                    @click="menuShown = false"
                  >
                    <XMarkIcon class="size-6" />
                  </button>
                </div>
              </TransitionChild>

              <div class="w-full h-screen overflow-y-auto">
                <div class="min-h-full divide-y divide-line bg-canvas">
                  <!-- top menu badge with low budget logo -->
                  <div class="flex h-16 items-center px-5">
                    <CommonLogo class="text-base" />
                  </div>

                  <!-- main menu -->
                  <div class="p-3">
                    <nav class="flex flex-1 flex-col">
                      <ul
                        role="list"
                        class="flex flex-1 flex-col gap-y-4"
                      >
                        <li class="space-y-1">
                          <div class="px-2.75 text-xs/6 font-medium text-subtle">
                            {{ $t('layout.menu.main') }}
                          </div>
                          <ul
                            role="list"
                            class="space-y-0.5"
                          >
                            <li
                              v-for="item in navigation"
                              :key="item.name"
                            >
                              <NuxtLink
                                :to="item.to"
                                :class="[isRoute(item.route, { startsWith: item.startsWith }) ? 'bg-accent-surface text-content [&>svg]:text-accent' : 'text-muted hover:bg-surface hover:text-content', 'group flex min-h-11 items-center gap-x-2.5 rounded-control px-2.75 py-2 text-sm font-medium lg:min-h-0']"
                              >
                                <component
                                  :is="item.icon"
                                  class="size-4.5 shrink-0"
                                />
                                {{ $t(item.name) }}
                              </NuxtLink>
                            </li>
                          </ul>
                        </li>
                        <li
                          v-if="createNavigation.length > 0"
                          class="space-y-1"
                        >
                          <div class="px-2.75 text-xs/6 font-medium text-subtle">
                            {{ $t('layout.menu.create.title') }}
                          </div>
                          <ul
                            role="list"
                            class="space-y-0.5"
                          >
                            <li
                              v-for="item in createNavigation"
                              :key="item.name"
                            >
                              <NuxtLink
                                :to="item.to"
                                class="group flex min-h-11 items-center gap-x-2.5 rounded-control px-2.75 py-2 text-sm font-medium lg:min-h-0 text-muted hover:bg-surface hover:text-content"
                              >
                                <component
                                  :is="item.icon"
                                  class="size-4.5 shrink-0"
                                />
                                {{ $t(item.name) }}
                              </NuxtLink>
                            </li>
                          </ul>
                        </li>
                        <li class="space-y-1">
                          <div class="px-2.75 text-xs/6 font-medium text-subtle">
                            {{ $t('layout.menu.settings') }}
                          </div>
                          <ul
                            role="list"
                            class="space-y-0.5"
                          >
                            <li
                              v-for="item in settingNavigation"
                              :key="item.name"
                            >
                              <NuxtLink
                                :to="item.to"
                                :class="[isRoute(item.route, { startsWith: item.startsWith }) ? 'bg-accent-surface text-content [&>svg]:text-accent' : 'text-muted hover:bg-surface hover:text-content', 'group flex min-h-11 items-center gap-x-2.5 rounded-control px-2.75 py-2 text-sm font-medium lg:min-h-0']"
                              >
                                <component
                                  :is="item.icon"
                                  class="size-4.5 shrink-0"
                                />
                                {{ $t(item.name) }}
                              </NuxtLink>
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </nav>
                  </div>

                  <!-- logout section -->
                  <div class="p-3">
                    <form
                      method="POST"
                      action="#"
                      role="none"
                      @submit.prevent="logout"
                    >
                      <button
                        type="submit"
                        class="group flex min-h-11 items-center gap-x-2.5 rounded-control px-2.75 py-2 text-sm font-medium lg:min-h-0 w-full text-muted hover:bg-surface hover:text-content"
                        role="menuitem"
                        tabindex="-1"
                      >
                        <ArrowLeftStartOnRectangleIcon class="size-4.5 shrink-0" />
                        {{ $t('layout.menu.logout') }}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </TransitionRoot>

    <!-- right notifications sidebar -->
    <LayoutNotificationPanel
      @mark-read="onMarkRead"
      @mark-all-read="onMarkAllRead"
    />

    <!-- left-side menu -->
    <div class="hidden h-full w-61 shrink-0 flex-col lg:flex">
      <!-- left-side menu header -->
      <div class="flex h-16 shrink-0 items-center px-5.5">
        <CommonLogo class="text-base" />
      </div>

      <div class="flex-1 min-h-0 overflow-y-auto px-3 pt-1 pb-3">
        <ul
          role="list"
          class="flex flex-1 flex-col gap-y-4"
        >
          <li class="space-y-1">
            <div class="px-2.75 text-xs/6 font-medium text-subtle">
              {{ $t('layout.menu.main') }}
            </div>
            <ul
              role="list"
              class="space-y-1"
            >
              <li
                v-for="item in navigation"
                :key="item.name"
              >
                <NuxtLink
                  :to="item.to"
                  :class="[isRoute(item.route, { startsWith: item.startsWith }) ? 'bg-accent-surface text-content [&>svg]:text-accent' : 'text-muted hover:bg-surface hover:text-content', 'group flex min-h-11 items-center gap-x-2.5 rounded-control px-2.75 py-2 text-sm font-medium lg:min-h-0']"
                >
                  <component
                    :is="item.icon"
                    class="size-4.5 shrink-0"
                  />
                  {{ $t(item.name) }}
                </NuxtLink>
              </li>
            </ul>
          </li>
          <li
            v-if="createNavigation.length > 0"
            class="space-y-1"
          >
            <div class="px-2.75 text-xs/6 font-medium text-subtle">
              {{ $t('layout.menu.create.title') }}
            </div>
            <ul
              role="list"
              class="space-y-1"
            >
              <li
                v-for="item in createNavigation"
                :key="item.name"
              >
                <NuxtLink
                  :to="item.to"
                  class="group flex min-h-11 items-center gap-x-2.5 rounded-control px-2.75 py-2 text-sm font-medium lg:min-h-0 text-muted hover:bg-surface hover:text-content"
                >
                  <component
                    :is="item.icon"
                    class="size-4.5 shrink-0"
                  />
                  {{ $t(item.name) }}
                </NuxtLink>
              </li>
            </ul>
          </li>
          <li class="space-y-1">
            <div class="px-2.75 text-xs/6 font-medium text-subtle">
              {{ $t('layout.menu.settings') }}
            </div>
            <ul
              role="list"
              class="space-y-1"
            >
              <li
                v-for="item in settingNavigation"
                :key="item.name"
              >
                <NuxtLink
                  :to="item.to"
                  :class="[isRoute(item.route, { startsWith: item.startsWith }) ? 'bg-accent-surface text-content [&>svg]:text-accent' : 'text-muted hover:bg-surface hover:text-content', 'group flex min-h-11 items-center gap-x-2.5 rounded-control px-2.75 py-2 text-sm font-medium lg:min-h-0']"
                >
                  <component
                    :is="item.icon"
                    class="size-4.5 shrink-0"
                  />
                  {{ $t(item.name) }}
                </NuxtLink>
              </li>
            </ul>
          </li>
        </ul>
      </div>

      <!-- left-side menu footer -->
      <div class="shrink-0 px-5.5 py-4 text-xs text-subtle">
        &copy; {{ getYear() }} {{ appName }}, {{ $t('layout.menu.footer') }}
      </div>
    </div>

    <!-- right-side content -->
    <div class="flex min-w-0 flex-1 flex-col overflow-y-auto lg:my-2.5 lg:mr-2.5 lg:rounded-panel lg:border lg:border-line lg:bg-panel">
      <!-- application navbar - search, language, notifications -->
      <div class="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-2 border-b border-line bg-canvas px-3 lg:h-13 lg:bg-panel lg:px-5">
        <!-- button to open sidebar -->
        <button
          type="button"
          class="touch-target flex items-center justify-center rounded-control border border-strong bg-surface text-content hover:bg-raised lg:size-8 lg:hidden"
          @click="menuShown = true"
        >
          <Bars4Icon class="size-5" />
        </button>

        <div class="flex min-w-0 flex-1 items-center justify-between gap-x-2">
          <!-- search form -->
          <form
            id="search-form"
            class="relative flex min-w-0 flex-1 items-center lg:max-w-90"
            action="#"
            method="GET"
            @submit.prevent="search"
          >
            <div class="flex w-full">
              <input
                id="search"
                v-model="query"
                type="search"
                name="search"
                class="field-control field-control-sm block w-full focus:z-10 sm:rounded-r-none"
                :placeholder="$t('layout.navbar.search.placeholder')"
                :minlength="searchConfig.minQueryLength"
                required
              >
              <button
                type="submit"
                class="touch-target relative -ml-px hidden items-center justify-center rounded-r-control border border-field bg-surface px-2.25 text-muted hover:bg-raised hover:text-content sm:inline-flex"
              >
                <MagnifyingGlassIcon class="size-5 lg:size-4" />
              </button>
            </div>
          </form>

          <!-- notifications, user info, language -->
          <div class="flex items-center gap-x-2">
            <CommonIndicator
              variant="danger"
              :number="notificationsCount"
            >
              <button
                v-tooltip="$t('tooltip.layout.notifications')"
                type="button"
                class="relative touch-target flex items-center justify-center rounded-control border border-strong bg-surface text-content hover:bg-raised lg:size-8"
                @click="toggleNotificationPanel(true)"
              >
                <BellIcon class="size-5 lg:size-4" />
              </button>
            </CommonIndicator>

            <LayoutLanguageDropdown />

            <LayoutProfileDropdown />
          </div>
        </div>
      </div>

      <div class="space-y-3.5 px-3.5 py-4.5 lg:space-y-4 lg:p-5">
        <!-- page title teleport destination - title, actions, etc. -->
        <div id="page-title" />

        <!-- page content -->
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  Dialog,
  DialogPanel,
  TransitionChild,
  TransitionRoot,
} from '@headlessui/vue'
import {
  HomeIcon,
  UsersIcon,
  Bars4Icon,
  BellIcon,
  MagnifyingGlassIcon,
  UserCircleIcon,
  UserGroupIcon,
  ArrowLeftStartOnRectangleIcon,
  XMarkIcon,
  BriefcaseIcon,
  MegaphoneIcon,
} from '@heroicons/vue/24/outline'
import { searchConfig } from '~/config/search'

const { toggleNotificationPanel } = useLayoutNotificationPanel()
const { startPoll, endPoll } = usePoll()
const { appName } = useAppConfig()
const { logoutUser } = useAuth<true>()
const api = useApi()
const toaster = useToaster()
const route = useRoute()
const policy = usePolicy()

const loggingOut = ref<boolean>(false)
const query = ref<string | null>(null)

const menuShown = ref<boolean>(false)
const notificationsCount = ref<number>(0)

const navigation = [
  {
    name: 'page.dashboard.title',
    to: '/',
    icon: HomeIcon,
    route: 'index',
    startsWith: false,
  },
  {
    name: 'page.position.title',
    to: '/positions',
    icon: BriefcaseIcon,
    route: 'positions',
    startsWith: true,
  },
  {
    name: 'page.candidate.title',
    to: '/candidates',
    icon: UsersIcon,
    route: 'candidates',
    startsWith: true,
  },
  policy.advertisement.overview()
    ? {
        name: 'page.advertisement.title',
        to: '/advertisements',
        icon: MegaphoneIcon,
        route: 'advertisements',
        startsWith: true,
      }
    : null,
].filter(item => item !== null)

const createNavigation = [
  policy.position.store()
    ? {
        name: 'layout.menu.create.position',
        to: '/positions/create',
        icon: BriefcaseIcon,
      }
    : null,
].filter(action => action !== null)

const settingNavigation = [
  {
    name: 'page.profile.title',
    to: '/profile',
    icon: UserCircleIcon,
    route: 'profile',
    startsWith: true,
  },
  {
    name: 'page.company.title',
    to: '/company',
    icon: UserGroupIcon,
    route: 'company',
    startsWith: true,
  },
]

async function search(): Promise<void> {
  await navigateTo({
    path: '/search',
    query: {
      q: query.value,
    },
  })
}

async function logout(): Promise<void> {
  loggingOut.value = true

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

  loggingOut.value = false
}

// close side menu when route changes
watch(() => route.path, () => {
  menuShown.value = false
})

watch(() => [route.name, route.query.q], () => {
  query.value = route.name === 'search' && typeof route.query.q === 'string' ? route.query.q : null
}, { immediate: true })

async function refreshNotifications(): Promise<void> {
  const result = await handle(async () => api.notification.unread().then(res => res._data!.data.count))

  if (!result.success) {
    return
  }

  notificationsCount.value = result.result
}

function onMarkRead(): void {
  if (notificationsCount.value > 0) {
    notificationsCount.value -= 1
  }
}

function onMarkAllRead(): void {
  notificationsCount.value = 0
}

onMounted(() => {
  startPoll(refreshNotifications, 5 * 60 * 1000, true) // every 5 min
})

onBeforeUnmount(endPoll)
</script>
