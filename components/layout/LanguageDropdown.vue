<template>
  <CommonDropdown>
    <template #button="{ open }">
      <button
        v-tooltip="$t('tooltip.layout.language')"
        type="button"
        class="touch-target flex items-center justify-center rounded-control border border-strong bg-surface text-content hover:bg-raised lg:size-8"
        @click="open"
      >
        <CommonSpinner
          v-if="isLoading"
          class="size-5"
        />
        <LanguageIcon
          v-else
          class="size-5 lg:size-4"
        />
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
          <button
            v-for="locale in locales"
            :key="locale.code"
            :class="[locale.code === currentLocale ? 'bg-raised text-content' : 'text-muted hover:bg-raised hover:text-content', 'flex min-h-11 w-full items-center gap-2 rounded-item px-2.5 py-2 text-left text-control lg:min-h-0']"
            type="button"
            @click="close(() => switchLocale(locale.code))"
          >
            <span class="flex-1">{{ locale.name }}</span>
            <CheckIcon
              v-if="locale.code === currentLocale"
              class="size-4 text-accent"
            />
          </button>
        </div>
      </div>
    </template>
  </CommonDropdown>
</template>

<script setup lang="ts">
import { CheckIcon, LanguageIcon } from '@heroicons/vue/24/outline'
import type { LocaleObject } from '@nuxtjs/i18n'

const { user, setUser } = useAuth<true>()
const api = useApi()
const toaster = useToaster()
const { locales, locale: currentLocale, setLocale } = useI18n()
const moment = useMoment()

const isLoading = ref<boolean>(false)

async function switchLocale(locale: LocaleObject['code']) {
  if (locale === currentLocale.value) {
    return
  }

  isLoading.value = true

  await handle(async () => {
    // save selected locale
    const response = await api.user.update(user.value.id, {
      keys: ['language'],
      language: locale,
    })

    const newUser = response._data!.data.user

    // update user model reference
    setUser(newUser)

    await setLocale(locale)
    moment.locale(locale)

    await toaster.success({
      title: 'toast.languageChange',
    })
  })

  isLoading.value = false
}
</script>
