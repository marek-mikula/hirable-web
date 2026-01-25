<template>
  <div class="space-y-3">
    <div
      v-if="model.length > 0"
      class="border border-gray-200 rounded-md divide-y divide-gray-200 bg-white"
    >
      <div
        v-for="(publication, index) in model"
        :key="index"
        class="px-3 py-3 space-y-2"
      >
        <div class="grid grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_10rem_10rem_2rem] gap-3 items-start">
          <FormSuggestInput
            v-model="publication.channel"
            class="col-span-2 lg:col-span-1"
            :name="`publications[${index}][channel]`"
            :label="$t('model.advertisementPublication.channel')"
            :suggester="createPublicationChannelsSuggester()"
            :error="firstError(`publications.${index}.channel`)"
            :maxlength="100"
            required
          />

          <FormInput
            v-model="publication.label"
            class="col-span-2 lg:col-span-1"
            :name="`publications[${index}][label]`"
            :label="$t('model.advertisementPublication.label')"
            :error="firstError(`publications.${index}.label`)"
            :hint="isLabelRequired(publication) ? $t('form.hint.advertisementPublication.labelRequired') : undefined"
            :required="isLabelRequired(publication)"
            :maxlength="100"
          />

          <FormInput
            v-model="publication.validFrom"
            :name="`publications[${index}][validFrom]`"
            type="date"
            :label="$t('model.advertisementPublication.validFrom')"
            :error="firstError(`publications.${index}.validFrom`)"
            :min="advertisementValidity.validFrom ?? undefined"
            :max="advertisementValidity.validTo ?? undefined"
          />

          <FormInput
            v-model="publication.validTo"
            :name="`publications[${index}][validTo]`"
            type="date"
            :label="$t('model.advertisementPublication.validTo')"
            :error="firstError(`publications.${index}.validTo`)"
            :min="publication.validFrom ?? advertisementValidity.validFrom ?? undefined"
            :max="advertisementValidity.validTo ?? undefined"
          />

          <div class="col-span-2 lg:col-span-1 flex justify-end lg:pt-7">
            <CommonButton
              v-tooltip="$t('common.action.remove')"
              :icon="TrashIcon"
              variant="blank"
              :size="1"
              class="text-gray-400 hover:text-red-600"
              @click="removePublication(index)"
            />
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
          <span class="inline-flex items-center gap-1 text-gray-500">
            <CalendarDaysIcon class="size-4 shrink-0" />
            <AdvertisementValidityRange :validity="getValidity(publication)" />
          </span>

          <span
            v-if="getValidity(publication).isLimitedByAdvertisement"
            class="inline-flex items-center gap-1 text-amber-600"
          >
            <ExclamationTriangleIcon class="size-4 shrink-0" />
            {{ $t('component.advertisement.publications.limitedByAdvertisement') }}
          </span>

          <span
            v-if="getLink(publication)"
            class="inline-flex items-center gap-1 text-gray-500 min-w-0"
          >
            <LinkIcon class="size-4 shrink-0" />
            <CommonClipboard
              class="truncate"
              :value="getLink(publication)!"
            />
          </span>
        </div>
      </div>
    </div>

    <p
      v-else
      class="text-sm text-gray-500"
    >
      {{ $t('component.advertisement.publications.empty') }}
    </p>

    <p
      v-if="firstError('publications')"
      class="text-xs text-red-400"
    >
      {{ firstError('publications') }}
    </p>

    <p class="text-xs text-gray-400">
      {{ $t('form.hint.advertisementPublication.validity') }}
    </p>

    <CommonButton
      :icon="PlusIcon"
      :label="$t('component.advertisement.publications.add')"
      variant="secondary"
      @click="addPublication"
    />
  </div>
</template>

<script setup lang="ts">
import { CalendarDaysIcon, ExclamationTriangleIcon, LinkIcon, PlusIcon, TrashIcon } from '@heroicons/vue/24/outline'
import type { PublicationData } from '~/repositories/advertisement/inputs'
import type { AdvertisementPublication } from '~/repositories/resources'
import type { PublicationValidity, ValidityInterval } from '~/types/common'
import { getChannelsUsedMoreThanOnce, getPublicationValidity, normalizeChannelName } from '~/functions/advertisement'
import { createPublicationChannelsSuggester } from '~/functions/suggest'

const props = withDefaults(defineProps<{
  advertisementValidity: ValidityInterval
  firstError: (field: string, startsWith?: boolean) => string | null
  publications?: AdvertisementPublication[]
}>(), {
  publications: () => [],
})

const model = defineModel<PublicationData[]>({ required: true })

const channelsUsedMoreThanOnce = computed<string[]>(() => getChannelsUsedMoreThanOnce(model.value.map(publication => publication.channel)))

function isLabelRequired(publication: PublicationData): boolean {
  return channelsUsedMoreThanOnce.value.includes(normalizeChannelName(publication.channel))
}

function getValidity(publication: PublicationData): PublicationValidity {
  return getPublicationValidity(props.advertisementValidity, publication)
}

function getLink(publication: PublicationData): string | null {
  return props.publications.find(item => item.id === publication.id)?.link ?? null
}

function addPublication(): void {
  model.value.push({
    channel: null,
    label: null,
    validFrom: null,
    validTo: null,
  })
}

function removePublication(index: number): void {
  model.value.splice(index, 1)
}
</script>
