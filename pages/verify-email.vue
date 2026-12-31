<template>
  <div class="flex min-h-dvh items-center justify-center p-4 lg:p-8">
    <div class="w-full max-w-110 space-y-6.5 rounded-dialog border border-line bg-panel px-5 py-7 shadow-dialog sm:p-9">
      <h2 class="text-center text-title font-semibold text-content">
        {{ $t('page.verifyEmail.title') }}
      </h2>

      <VerificationVerifyEmail :token="token" />

      <div class="flex justify-center">
        <CommonLocaleSwitch />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
  validate(route) {
    return typeof route.query.token === 'string'
  },
})

const { t } = useI18n()
const token = useRouteQuery<string>('token')

useHead({
  title: () => t('page.verifyEmail.title'),
})
</script>
