<template>
  <NuxtLayout name="default">
    <main class="grid min-h-screen place-items-center px-4 py-12">
      <div class="w-full max-w-md rounded-dialog border border-line bg-panel px-6 py-10 text-center">
        <p class="text-base font-semibold text-accent">
          {{ code }}
        </p>

        <h1 class="mt-2 text-title font-semibold text-balance break-words text-content">
          {{ title }}
        </h1>

        <p class="mt-3 text-sm text-pretty text-muted">
          {{ message }}
        </p>

        <div class="mt-6 flex items-center justify-center">
          <CommonButton
            :size="4"
            :label="isLoggedIn ? $t('common.action.home') : $t('common.action.backToLogin')"
            @click="handleError"
          />
        </div>
      </div>
    </main>
  </NuxtLayout>
</template>

<script setup lang="ts">
import _ from 'lodash'
import type { NuxtError } from 'nuxt/app'
import { RESPONSE_CODE } from '~/types/enums'
import type { ErrorRule } from '~/types/error.types'
import { getMergedCandidatePath } from '~/functions/candidate'

const props = defineProps<{
  error: NuxtError
}>()
const { isLoggedIn } = useAuth()
const { t } = useI18n()
const route = useRoute()

const rules: ErrorRule[] = [
  {
    routes: ['approve'],
    codes: [RESPONSE_CODE.TOKEN_MISSING, RESPONSE_CODE.TOKEN_CORRUPTED, RESPONSE_CODE.TOKEN_INVALID],
    translations: {
      title: 'error.custom.approve.invalidToken.title',
      message: 'error.custom.approve.invalidToken.message',
    },
  },
  {
    routes: ['apply'],
    codes: [RESPONSE_CODE.TOKEN_MISSING, RESPONSE_CODE.TOKEN_INVALID],
    translations: {
      title: 'error.custom.apply.invalidToken.title',
      message: 'error.custom.apply.invalidToken.message',
    },
  },
  {
    routes: ['candidates-id', 'candidates-id-positions', 'candidates-id-evaluation'],
    codes: [RESPONSE_CODE.CANDIDATE_MERGED],
    translations: {
      title: 'error.custom.candidate.merged.title',
      message: 'error.custom.candidate.merged.message',
    },
    redirect: (data, path) => {
      const candidateId = (data.data as { candidateId?: number } | undefined)?.candidateId

      return candidateId ? getMergedCandidatePath(path, candidateId) : null
    },
  },
  {
    routes: ['apply'],
    codes: [RESPONSE_CODE.APPLICATION_ENDED],
    translations: {
      title: 'error.custom.apply.applicationEnded.title',
      message: 'error.custom.apply.applicationEnded.message',
    },
  },
]

const code = ((): number => {
  const handledErrors = [
    401,
    403,
    404,
    429,
    500,
    503,
  ]

  const status = props.error.status ?? 500

  return handledErrors.includes(status) ? status : 500
})()

const responseCode = ((): RESPONSE_CODE | null => {
  const data = props.error.data

  if (typeof data !== 'object' || data === null || !('code' in data)) {
    return null
  }

  return data.code as RESPONSE_CODE
})()

const rule = ((): ErrorRule | null => {
  if (responseCode === null) {
    return null
  }

  for (const rule of rules) {
    if (!rule.routes.includes(_.toString(route.name))) {
      continue
    }

    if (!rule.codes.includes(responseCode)) {
      continue
    }

    return rule
  }

  return null
})()

const redirectPath = rule?.redirect?.(props.error.data as Record<string, unknown>, route.path) ?? null

if (redirectPath !== null) {
  await clearError({ redirect: redirectPath })
}

const title = ((): string => t(rule?.translations.title ?? `error.title.${code}`))()
const message = ((): string => t(rule?.translations.message ?? `error.message.${code}`))()

function handleError(): void {
  if (isLoggedIn.value) {
    void clearError({ redirect: '/' })
  }
  else {
    void clearError({ redirect: '/login' })
  }
}
</script>
