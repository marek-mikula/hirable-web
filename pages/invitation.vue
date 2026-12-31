<template>
  <div class="flex min-h-dvh items-center justify-center p-4 lg:p-8">
    <div class="w-full max-w-110 space-y-6.5 rounded-dialog border border-line bg-panel px-5 py-7 shadow-dialog sm:p-9">
      <div class="space-y-2">
        <h2 class="text-center text-title font-semibold text-content">
          {{ $t('page.invitation.title') }}
        </h2>
        <p class="text-sm text-muted text-center">
          {{ $t('page.invitation.subtitle') }}
        </p>
      </div>

      <RegisterForm
        :token="token"
        no-company
      />

      <div class="flex justify-center">
        <CommonLocaleSwitch />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
  middleware: 'guest',
  validate(route) {
    return typeof route.query.token === 'string'
  },
})

const token = useRouteQuery<string>('token')
const { t } = useI18n()

useHead({
  title: () => t('page.invitation.title'),
})
</script>
