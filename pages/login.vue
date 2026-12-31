<template>
  <div class="flex min-h-dvh items-center justify-center p-4 lg:p-8">
    <div class="w-full max-w-110 space-y-6.5 rounded-dialog border border-line bg-panel px-5 py-7 shadow-dialog sm:p-9">
      <h2 class="text-center text-title font-semibold text-content">
        <CommonLogo />
      </h2>

      <LoginForm :backlink="backlink" />

      <p class="text-center text-sm space-x-1">
        <span class="text-muted">
          {{ $t('page.login.notAMember') }}
        </span>
        <CommonLink :to="'/register-request'">
          {{ $t('page.login.createAnAccount') }}
        </CommonLink>
      </p>

      <div class="flex justify-center">
        <CommonLocaleSwitch />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'default',
  middleware: 'guest',
})

const { t } = useI18n()
const backlink = useRouteQuery<string | null>('backlink')

useHead({
  title: () => t('page.login.title'),
})
</script>
