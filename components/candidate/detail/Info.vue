<template>
  <div>
    <div class="space-y-3 lg:space-y-4">
      <div class="overflow-hidden rounded-section border border-line bg-surface">
        <dl class="pb-3">
          <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
            <CommonSectionTitle
              class="flex-1"
              :icon="candidateSectionIcons.info"
              :title="$t('model.candidate.sections.info')"
            />
            <CommonButton
              v-if="policy.candidate.update(candidate) && !disableEdit"
              v-tooltip="$t('common.action.edit')"
              variant="blank"
              class="shrink-0"
              :size="1"
              :icon="PencilIcon"
              @click="editSectionModal = CANDIDATE_SECTION.INFO"
            />
          </div>
          <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
            <dt class="text-sm text-muted">
              {{ $t('model.common.firstname') }}
            </dt>
            <dd class="mt-0.5 text-sm text-content sm:mt-0">
              {{ candidate.firstname }}
            </dd>
          </div>
          <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
            <dt class="text-sm text-muted">
              {{ $t('model.common.lastname') }}
            </dt>
            <dd class="mt-0.5 text-sm text-content sm:mt-0">
              {{ candidate.lastname }}
            </dd>
          </div>
          <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
            <dt class="text-sm text-muted">
              {{ $t('model.common.email') }}
            </dt>
            <dd class="mt-0.5 text-sm text-content sm:mt-0">
              <CommonClipboard :value="candidate.email" />
            </dd>
          </div>
          <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
            <dt class="text-sm text-muted">
              {{ $t('model.common.phone') }}
            </dt>
            <dd class="mt-0.5 text-sm text-content sm:mt-0">
              <CommonClipboard :value="candidate.phone" />
            </dd>
          </div>
          <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
            <dt class="text-sm text-muted">
              {{ $t('model.common.language') }}
            </dt>
            <dd class="mt-0.5 text-sm text-content sm:mt-0">
              {{ $t(`common.language.${candidate.language}`) }}
            </dd>
          </div>
          <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
            <dt class="text-sm text-muted">
              {{ $t('model.common.gender') }}
            </dt>
            <dd class="mt-0.5 text-sm text-content sm:mt-0">
              {{ candidate.gender ? $t(`common.gender.${candidate.gender}`) : '-' }}
            </dd>
          </div>
          <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
            <dt class="text-sm text-muted">
              {{ $t('model.common.birthDate') }}
            </dt>
            <dd class="mt-0.5 text-sm text-content sm:mt-0">
              {{ candidate.birthDate ? $formatter.date(candidate.birthDate) : '-' }}
            </dd>
          </div>
        </dl>
      </div>

      <div class="overflow-hidden rounded-section border border-line bg-surface">
        <dl class="pb-3">
          <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
            <CommonSectionTitle
              class="flex-1"
              :icon="candidateSectionIcons.experience"
              :title="$t('model.candidate.sections.experience')"
            />
            <CommonButton
              v-if="policy.candidate.update(candidate) && !disableEdit"
              v-tooltip="$t('common.action.edit')"
              variant="blank"
              class="shrink-0"
              :size="1"
              :icon="PencilIcon"
              @click="editSectionModal = CANDIDATE_SECTION.EXPERIENCE"
            />
          </div>
          <ul
            v-if="candidate.experience.length > 0"
            role="list"
            class="space-y-2 px-4.5 pt-1 pb-1.5"
          >
            <li
              v-for="(experience, index) in candidate.experience"
              :key="index"
              class="rounded-control border border-strong bg-raised px-3.5 py-2.5"
            >
              <div class="flex justify-between gap-x-4">
                <div class="py-0.5 text-sm text-muted">
                  <span class="font-medium text-content">{{ experience.position }}</span>
                  <span
                    v-if="experience.employer"
                    class="ml-2"
                  >@{{ experience.employer }}</span>
                </div>
                <span
                  v-if="experience.from && experience.to"
                  class="flex-none py-0.5 text-xs/5 text-muted"
                >
                  {{ $formatter.date(experience.from) }} - {{ $formatter.date(experience.to) }}
                </span>
                <span
                  v-else-if="experience.from"
                  class="flex-none py-0.5 text-xs/5 text-muted"
                >
                  {{ $formatter.date(experience.from) }} - ?
                </span>
                <span
                  v-else-if="experience.to"
                  class="flex-none py-0.5 text-xs/5 text-muted"
                >
                  ? - {{ $formatter.date(experience.to) }}
                </span>
              </div>
              <p
                v-if="experience.description "
                class="mt-2 text-sm text-muted"
              >
                {{ experience.description }}
              </p>
            </li>
          </ul>
          <p
            v-else
            class="px-4.5 py-1.75 text-sm text-muted"
          >
            {{ $t('component.candidate.experience.empty') }}
          </p>
        </dl>
      </div>

      <div class="overflow-hidden rounded-section border border-line bg-surface">
        <dl class="pb-3">
          <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
            <CommonSectionTitle
              class="flex-1"
              :icon="candidateSectionIcons.links"
              :title="$t('model.candidate.sections.links')"
            />
            <CommonButton
              v-if="policy.candidate.update(candidate) && !disableEdit"
              v-tooltip="$t('common.action.edit')"
              variant="blank"
              class="shrink-0"
              :size="1"
              :icon="PencilIcon"
              @click="editSectionModal = CANDIDATE_SECTION.LINKS"
            />
          </div>
          <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
            <dt class="text-sm text-muted">
              {{ $t('model.common.linkedin') }}
            </dt>
            <dd class="mt-0.5 text-sm text-content sm:mt-0">
              <CommonClipboard
                v-if="candidate.linkedin"
                :value="candidate.linkedin"
              />
              <span v-else>-</span>
            </dd>
          </div>
          <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
            <dt class="text-sm text-muted">
              {{ $t('model.common.instagram') }}
            </dt>
            <dd class="mt-0.5 text-sm text-content sm:mt-0">
              <CommonClipboard
                v-if="candidate.instagram"
                :value="candidate.instagram"
              />
              <span v-else>-</span>
            </dd>
          </div>
          <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
            <dt class="text-sm text-muted">
              {{ $t('model.common.github') }}
            </dt>
            <dd class="mt-0.5 text-sm text-content sm:mt-0">
              <CommonClipboard
                v-if="candidate.github"
                :value="candidate.github"
              />
              <span v-else>-</span>
            </dd>
          </div>
          <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
            <dt class="text-sm text-muted">
              {{ $t('model.common.portfolio') }}
            </dt>
            <dd class="mt-0.5 text-sm text-content sm:mt-0">
              <CommonClipboard
                v-if="candidate.portfolio"
                :value="candidate.portfolio"
              />
              <span v-else>-</span>
            </dd>
          </div>
        </dl>
      </div>

      <div class="overflow-hidden rounded-section border border-line bg-surface">
        <dl class="pb-3">
          <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
            <CommonSectionTitle
              class="flex-1"
              :icon="candidateSectionIcons.other"
              :title="$t('model.candidate.sections.other')"
            />
            <CommonButton
              v-if="policy.candidate.update(candidate) && !disableEdit"
              v-tooltip="$t('common.action.edit')"
              variant="blank"
              class="shrink-0"
              :size="1"
              :icon="PencilIcon"
              @click="editSectionModal = CANDIDATE_SECTION.OTHER"
            />
          </div>
          <div class="px-4.5 py-1.75">
            <dt class="text-sm text-muted">
              {{ $t('model.common.tags') }}
            </dt>
            <dd class="mt-0.5 text-sm text-content sm:mt-0">
              <div
                v-if="candidate.tags.length > 0"
                class="flex flex-wrap items-center -ml-1 -mt-1"
              >
                <CommonBadge
                  v-for="(tag, index) in candidate.tags"
                  :key="index"
                  class="ml-1 mt-1"
                  variant="secondary"
                  :label="tag"
                />
              </div>
              <span v-else>-</span>
            </dd>
          </div>
          <div class="px-4.5 py-1.75">
            <dt class="text-sm text-muted">
              {{ $t('model.candidate.cv') }}
            </dt>
            <dd
              v-if="candidate.cvs.length > 0"
              class="mt-2 sm:col-span-2 space-y-1"
            >
              <CommonFile
                v-for="file in candidate.cvs"
                :key="file.id"
                :file="file"
                :disable-edit="!policy.candidate.update(candidate) || disableEdit"
                @delete="(f) => onDeleteFile(f, 'cvs')"
              />
            </dd>
            <dd
              v-else
              class="mt-0.5 text-sm text-content sm:mt-0"
            >
              -
            </dd>
          </div>
          <div class="px-4.5 py-1.75">
            <dt class="text-sm text-muted">
              {{ $t('model.candidate.otherFiles') }}
            </dt>
            <dd
              v-if="candidate.otherFiles.length > 0"
              class="mt-2 sm:col-span-2 space-y-1"
            >
              <CommonFile
                v-for="file in candidate.otherFiles"
                :key="file.id"
                :file="file"
                :disable-edit="!policy.candidate.update(candidate)"
                @delete="(f) => onDeleteFile(f, 'otherFiles')"
              />
            </dd>
            <dd
              v-else
              class="mt-0.5 text-sm text-content sm:mt-0"
            >
              -
            </dd>
          </div>
        </dl>
      </div>
    </div>

    <LazyCandidateDetailEditModal
      v-if="policy.candidate.update(candidate) && !disableEdit"
      :candidate="candidate"
      :section="editSectionModal"
      @close="editSectionModal = null"
      @update="onUpdate"
    />
  </div>
</template>

<script lang="ts" setup>
import { candidateSectionIcons } from '~/config/icons'
import type { CandidateShow, File as FileResource } from '~/repositories/resources'
import { PencilIcon } from '@heroicons/vue/24/outline'
import { CANDIDATE_SECTION } from '~/types/enums'

const props = defineProps<{
  candidate: CandidateShow
  disableEdit?: boolean
}>()

const emit = defineEmits<{
  (e: 'update', candidate: CandidateShow): void
}>()

const toaster = useToaster()
const policy = usePolicy()

const editSectionModal = ref<CANDIDATE_SECTION | null>(null)

function onUpdate(candidate: CandidateShow): void {
  editSectionModal.value = null
  emit('update', candidate)
}

async function onDeleteFile(file: FileResource, key: 'cvs' | 'otherFiles'): Promise<void> {
  emit('update', {
    ...props.candidate,
    [key]: props.candidate[key].filter(item => item.id !== file.id),
  })

  await toaster.success({
    title: 'toast.file.delete',
  })
}
</script>
