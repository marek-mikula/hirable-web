<template>
  <div class="flex h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
    <div class="w-full max-w-sm space-y-10">
      <h2 class="text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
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
