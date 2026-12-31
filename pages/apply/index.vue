<template>
  <div class="mx-auto max-w-2xl sm:p-3 lg:p-4 space-y-3 lg:space-y-4">
    <div class="bg-panel sm:rounded-dialog sm:border sm:border-line overflow-hidden divide-y divide-line">
      <div class="p-3 lg:p-4 space-y-3 lg:space-y-4">
        <img
          v-if="tokenInfo.advertisement?.imageUrl"
          :src="tokenInfo.advertisement.imageUrl"
          :alt="title"
          class="aspect-16/9 w-full rounded-control bg-paper object-cover"
        >

        <div>
          <h1 class="text-title font-semibold">
            {{ title }}
          </h1>
          <p class="mt-0.5 text-muted text-sm">
            {{ tokenInfo.position.companyName }}
          </p>
        </div>

        <!-- welcome message -->
        <p class="text-sm">
          {{ $t('page.apply.message') }}
        </p>

        <CommonRichText
          v-if="tokenInfo.advertisement"
          :html="tokenInfo.advertisement.content"
        />

        <!-- position detail -->
        <dl class="grid grid-cols-1 md:grid-cols-2 gap-2">
          <template v-if="detailShown">
            <div class="space-y-1 rounded-control border border-line bg-surface p-3 text-sm">
              <dd class="font-medium">
                {{ $t('model.position.workload') }}:
              </dd>
              <dt>
                {{ _.map(tokenInfo.position.workloads, 'label').join(', ') }}
              </dt>
            </div>
            <div class="space-y-1 rounded-control border border-line bg-surface p-3 text-sm">
              <dd class="font-medium">
                {{ $t('model.position.employmentRelationship') }}:
              </dd>
              <dt>
                {{ _.map(tokenInfo.position.employmentRelationships, 'label').join(', ') }}
              </dt>
            </div>
            <div class="space-y-1 rounded-control border border-line bg-surface p-3 text-sm">
              <dd class="font-medium">
                {{ $t('model.position.employmentForm') }}:
              </dd>
              <dt>
                {{ _.map(tokenInfo.position.employmentForms, 'label').join(', ') }}
              </dt>
            </div>
            <div
              v-if="tokenInfo.position.salary"
              class="space-y-1 rounded-control border border-line bg-surface p-3 text-sm"
            >
              <dd class="font-medium">
                {{ $t('model.position.salary') }}:
              </dd>
              <dt>
                {{ formatSalary(tokenInfo.position.salary) }}
              </dt>
            </div>
            <div
              v-if="tokenInfo.position.address"
              class="space-y-1 rounded-control border border-line bg-surface p-3 text-sm md:col-span-2"
            >
              <dd class="font-medium">
                {{ $t('model.position.address') }}:
              </dd>
              <dt>
                {{ tokenInfo.position.address }}
              </dt>
            </div>
            <div
              v-if="tokenInfo.position.benefits.length > 0"
              class="space-y-1 rounded-control border border-line bg-surface p-3 text-sm md:col-span-2"
            >
              <dd class="font-medium">
                {{ $t('model.position.benefits') }}:
              </dd>
              <dt>
                {{ _.map(tokenInfo.position.benefits, 'label').join(', ') }}
              </dt>
            </div>
            <div
              v-if="tokenInfo.position.contact"
              class="space-y-1 rounded-control border border-line bg-surface p-3 text-sm md:col-span-2"
            >
              <dd class="font-medium">
                {{ $t('model.common.contact') }}:
              </dd>
              <dt>
                <UserContact :contact="tokenInfo.position.contact" />
              </dt>
            </div>
          </template>
          <div class="md:col-span-2 flex">
            <CommonLinkButton
              class="touch-area text-sm w-full inline-flex items-center justify-center space-x-1"
              @click="detailShown = !detailShown"
            >
              <ChevronUpIcon
                v-if="detailShown"
                class="size-4"
              />
              <ChevronDownIcon
                v-else
                class="size-4"
              />
              <span>{{ $t('page.apply.positionDetail') }}</span>
            </CommonLinkButton>
          </div>
        </dl>
      </div>

      <ApplyForm
        :token="token"
        :token-info="tokenInfo"
      />
    </div>

    <div class="flex items-center justify-center">
      <CommonLocaleSwitch />
    </div>
  </div>
</template>

<script setup lang="ts">
import _ from 'lodash'
import type { TokenInfo } from '~/repositories/resources'
import { formatSalary } from '~/functions/position'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/vue/24/outline'

definePageMeta({
  layout: 'default',
  validate(route) {
    return typeof route.query.token === 'string'
  },
})

const token = useRouteQuery<string>('token')
const api = useApi()

const { data: tokenInfo } = await useRequiredAsyncData<TokenInfo>(`token-info-${token.value}`, () => api.application.tokenInfo(token.value).then(response => response._data!.data))

const title = computed<string>(() => tokenInfo.value.advertisement?.title ?? tokenInfo.value.position.name)

useHead({
  title,
  bodyAttrs: {
    class: 'bg-canvas',
  },
})

const detailShown = ref<boolean>(false)
</script>
