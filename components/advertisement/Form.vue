<template>
  <CommonForm
    id="advertisement-form"
    v-slot="{ isLoading, firstError }"
    :handler="handler"
    class="overflow-hidden rounded-section border border-line bg-surface"
  >
    <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
      <CommonSectionTitle
        :title="$t(advertisement ? 'page.advertisement.edit.title' : 'page.advertisement.create.title')"
      />
      <AdvertisementState
        v-if="advertisement"
        :advertisement="advertisement"
      />
      <CommonButton
        v-tooltip="$t('modal.advertisement.generate.open')"
        class="ml-auto"
        variant="secondary"
        :size="2"
        :icon="SparklesIcon"
        @click="openGenerateModal"
      />
    </div>

    <div class="px-4.5 pt-2 pb-4.5 grid lg:grid-cols-2 lg:gap-4 gap-3">
      <FormInput
        v-model="data.title"
        class="lg:col-span-2"
        name="title"
        :label="$t('model.advertisement.title')"
        :error="firstError('title')"
        :maxlength="advertisementConfig.maxTitleLength"
        required
      />

      <FormEditor
        v-model="data.content"
        class="lg:col-span-2"
        name="content"
        :label="$t('model.advertisement.content')"
        :error="firstError('content')"
        required
      />

      <FormInput
        v-model="data.validFrom"
        name="validFrom"
        type="date"
        :label="$t('model.advertisement.validFrom')"
        :error="firstError('validFrom')"
        :hint="$t('form.hint.advertisement.validFrom')"
      />

      <FormInput
        v-model="data.validTo"
        name="validTo"
        type="date"
        :label="$t('model.advertisement.validTo')"
        :error="firstError('validTo')"
        :min="data.validFrom ?? undefined"
        :hint="$t('form.hint.advertisement.validTo')"
      />

      <FormSelect
        v-model="shareSalaryOption"
        name="shareSalary"
        :label="$t('model.advertisement.shareSalary')"
        :error="firstError('shareSalary')"
        :options="shareSalaryOptions"
        hide-search
        disable-empty
      />

      <FormSelect
        v-model="shareContactOption"
        name="shareContact"
        :label="$t('model.advertisement.shareContact')"
        :error="firstError('shareContact')"
        :options="shareContactOptions"
        hide-search
        disable-empty
      />

      <FormFileUpload
        v-model="data.image"
        class="lg:col-span-2"
        name="image"
        :label="$t('model.advertisement.image')"
        :hint="$t(advertisement?.image ? 'form.hint.advertisement.imageReplace' : 'form.hint.advertisement.image')"
        :error="firstError('image')"
        :formats="advertisementConfig.image.extensions"
        :max-size="advertisementConfig.image.maxSize"
        accept="image/*"
      />

      <CommonFile
        v-if="advertisement?.image"
        class="lg:col-span-2"
        :file="advertisement.image"
        @delete="onDeleteImage"
      />
    </div>

    <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
      <CommonSectionTitle
        :title="$t('model.advertisement.sections.publications')"
      />
    </div>

    <div class="px-4.5 pb-4.5">
      <AdvertisementFormPublications
        v-model="data.publications"
        :advertisement-validity="data"
        :publications="advertisement?.publications"
        :first-error="firstError"
      />
    </div>

    <div class="px-4.5 pb-4.5 flex items-center justify-between space-x-2">
      <CommonButton
        variant="secondary"
        :label="$t('common.action.back')"
        @click="back"
      />
      <div
        v-if="advertisement"
        class="flex items-center gap-2"
      >
        <CommonButton
          v-if="policy.advertisement.publish(advertisement, position)"
          type="submit"
          variant="secondary"
          value="publish"
          :label="$t('common.action.publish')"
          :loading="isLoading"
        />
        <CommonButton
          v-if="policy.advertisement.pause(advertisement, position)"
          type="submit"
          variant="secondary"
          value="pause"
          :label="$t('common.action.pause')"
          :loading="isLoading"
        />
        <CommonButton
          type="submit"
          variant="primary"
          :label="$t('common.action.save')"
          :loading="isLoading"
        />
      </div>
      <div
        v-else
        class="flex items-center gap-2"
      >
        <CommonButton
          type="submit"
          variant="secondary"
          value="draft"
          :label="$t('page.advertisement.create.saveDraft')"
          :loading="isLoading"
        />
        <CommonButton
          type="submit"
          variant="primary"
          value="publish"
          :label="$t('page.advertisement.create.publish')"
          :loading="isLoading"
        />
      </div>
    </div>

    <AdvertisementGenerateModal
      ref="generateModal"
      v-model:versions="generatedVersions"
      :position-id="position.id"
      :advertisement-id="advertisement?.id ?? null"
      @accept="onGenerated"
    />
  </CommonForm>
</template>

<script setup lang="ts">
import { SparklesIcon } from '@heroicons/vue/24/outline'
import type { FormHandler } from '~/types/components/common/form.types'
import type { AdvertisementShow, GeneratedAdvertisement, PositionShow } from '~/repositories/resources'
import type { StoreData } from '~/repositories/advertisement/inputs'
import type { SelectOption } from '~/types/common'
import type { SelectValue } from '~/types/components/form/select.types'
import type { AdvertisementGenerateModalExpose, GenerateModalVersion } from '~/types/components/advertisement/generateModal.types'
import { ADVERTISEMENT_SHARE_OPTION } from '~/types/enums'
import { fromShareOption, toShareOption, toVersionData } from '~/functions/advertisement'
import { isEnumValue } from '~/functions/common'
import { advertisementConfig } from '~/config/advertisement'

const props = withDefaults(defineProps<{
  position: PositionShow
  advertisement?: AdvertisementShow | null
}>(), {
  advertisement: null,
})

const api = useApi()
const policy = usePolicy()
const toaster = useToaster()
const dataCollector = useDataCollector()
const { t } = useI18n()

const advertisement = ref<AdvertisementShow | null>(props.advertisement)
const data = ref<StoreData>(toData(props.advertisement))
const shareSalaryOption = ref<SelectValue>(toShareOption(props.advertisement?.shareSalary ?? null))
const shareContactOption = ref<SelectValue>(toShareOption(props.advertisement?.shareContact ?? null))
const generatedVersions = ref<GenerateModalVersion[]>([])

const generateModal = useTemplateRef<AdvertisementGenerateModalExpose>('generateModal')

const shareSalaryOptions = computed<SelectOption[]>(() => getShareOptions(props.position.shareSalary))
const shareContactOptions = computed<SelectOption[]>(() => getShareOptions(props.position.shareContact))

const handler: FormHandler = {
  async onSubmit(_form, event): Promise<void> {
    const formData = {
      ...data.value,
      shareSalary: toNullableBoolean(shareSalaryOption.value),
      shareContact: toNullableBoolean(shareContactOption.value),
    }

    const submitAction = (event.submitter as HTMLButtonElement | null)?.value

    if (advertisement.value) {
      await api.advertisement.update(props.position.id, advertisement.value.id, dataCollector.collect(formData))

      if (submitAction === 'publish') {
        await api.advertisement.publish(props.position.id, advertisement.value.id)

        await toaster.success({ title: 'toast.advertisement.publish' })
      }
      else if (submitAction === 'pause') {
        await api.advertisement.pause(props.position.id, advertisement.value.id)

        await toaster.success({ title: 'toast.advertisement.pause' })
      }
      else {
        await toaster.success({ title: 'toast.advertisement.update' })
      }
    }
    else {
      const publish = submitAction === 'publish'
      const versions = generatedVersions.value.map(toVersionData).filter(version => version !== null)

      await api.advertisement.store(props.position.id, dataCollector.collect({ ...formData, versions, publish }))

      await toaster.success({ title: publish ? 'toast.advertisement.storePublished' : 'toast.advertisement.store' })
    }

    await back()
  },
}

function toData(advertisementToEdit: AdvertisementShow | null): StoreData {
  return {
    title: advertisementToEdit?.title ?? null,
    content: advertisementToEdit?.content ?? null,
    validFrom: advertisementToEdit?.validFrom ?? null,
    validTo: advertisementToEdit?.validTo ?? null,
    shareSalary: null,
    shareContact: null,
    image: null,
    publications: (advertisementToEdit?.publications ?? []).map(publication => ({
      id: publication.id,
      channel: publication.channel.name,
      label: publication.label,
      validFrom: publication.validFrom,
      validTo: publication.validTo,
    })),
  }
}

function getShareOptions(positionValue: boolean): SelectOption[] {
  return [
    {
      value: ADVERTISEMENT_SHARE_OPTION.INHERIT,
      label: t('model.advertisement.shareOptions.inherit', { value: t(positionValue ? 'common.boolean.yes' : 'common.boolean.no') }),
    },
    { value: ADVERTISEMENT_SHARE_OPTION.YES, label: 'common.boolean.yes', translate: true },
    { value: ADVERTISEMENT_SHARE_OPTION.NO, label: 'common.boolean.no', translate: true },
  ]
}

function toNullableBoolean(option: SelectValue): boolean | null {
  return isEnumValue(ADVERTISEMENT_SHARE_OPTION, option) ? fromShareOption(option) : null
}

function openGenerateModal(): void {
  const { title, content } = data.value
  const canRevise = content !== null && content.length <= advertisementConfig.generate.maxContentLength

  generateModal.value?.open(canRevise ? { title, content } : null)
}

function onGenerated(advertisement: GeneratedAdvertisement): void {
  data.value.title = advertisement.title
  data.value.content = advertisement.content
}

function onDeleteImage(): void {
  advertisement.value!.image = null
}

async function back(): Promise<void> {
  const listLink = `/positions/${props.position.id}/advertisements`

  await navigateTo(props.advertisement ? `${listLink}/${props.advertisement.id}` : listLink)
}
</script>
