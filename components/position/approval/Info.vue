<template>
  <div class="overflow-hidden rounded-section border border-line bg-surface">
    <div
      v-if="!excludeHeader"
      class="flex items-center px-4.5 pt-4"
    >
      <h1 class="flex-1 min-w-0 truncate text-title font-semibold text-content">
        {{ $t('page.position.approve.title') }}
      </h1>
      <CommonLogo />
    </div>
    <div
      v-if="position.approveMessage"
      class="px-4.5 pt-4 pb-1"
    >
      <CommonAlert
        :title="position.approveMessage"
        variant="info"
        static
      />
    </div>
    <div>
      <dl class="pb-3">
        <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
          <CommonSectionTitle
            :icon="positionSectionIcons.info"
            :title="$t('model.position.sections.info')"
          />
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.name') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.name }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.department') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.department ?? '-' }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.field') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.field ? position.field.label : '-' }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.workload') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <ul
              v-if="position.workloads.length > 0"
              class="pl-3 list-disc"
            >
              <li
                v-for="workload in position.workloads"
                :key="workload.value"
              >
                {{ workload.label }}
              </li>
            </ul>
            <span v-else>-</span>
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.employmentRelationship') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <ul
              v-if="position.employmentRelationships.length > 0"
              class="pl-3 list-disc"
            >
              <li
                v-for="relationship in position.employmentRelationships"
                :key="relationship.value"
              >
                {{ relationship.label }}
              </li>
            </ul>
            <span v-else>-</span>
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.employmentForm') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <ul
              v-if="position.employmentForms.length > 0"
              class="pl-3 list-disc"
            >
              <li
                v-for="form in position.employmentForms"
                :key="form.value"
              >
                {{ form.label }}
              </li>
            </ul>
            <span v-else>-</span>
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.address') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.address ?? '-' }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.jobSeatsNum') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.jobSeatsNum }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75">
          <dt class="text-sm text-muted">
            {{ $t('model.position.description') }}
          </dt>
          <dd
            class="mt-0.5 whitespace-pre-line text-sm text-content sm:mt-0"
            v-text="position.description ?? '-'"
          />
        </div>

        <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
          <CommonSectionTitle
            :icon="positionSectionIcons.offer"
            :title="$t('model.position.sections.offer')"
          />
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.salary') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.salary.from && position.salary.to ? `${position.salary.from} - ${position.salary.to}` : position.salary.from }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.salaryType') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.salary.type.label }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.salaryFrequency') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.salary.frequency.label }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.salaryCurrency') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.salary.currency.label }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.salaryVar') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.salary.var ?? '-' }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.benefits') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <ul
              v-if="position.benefits.length > 0"
              class="pl-3 list-disc"
            >
              <li
                v-for="benefit in position.benefits"
                :key="benefit.value"
              >
                {{ benefit.label }}
              </li>
            </ul>
            <span v-else>-</span>
          </dd>
        </div>

        <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
          <CommonSectionTitle
            :icon="positionSectionIcons.hardSkills"
            :title="$t('model.position.sections.hardSkills')"
          />
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.minEducationLevel') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.minEducationLevel?.label ?? '-' }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.educationField') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.educationField ?? '-' }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.seniority') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <ul
              v-if="position.seniority.length > 0"
              class="pl-3 list-disc"
            >
              <li
                v-for="seniority in position.seniority"
                :key="seniority.value"
              >
                {{ seniority.label }}
              </li>
            </ul>
            <span v-else>-</span>
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.experience') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.experience ?? '-' }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75">
          <dt class="text-sm text-muted">
            {{ $t('model.position.hardSkills') }}
          </dt>
          <dd
            class="mt-0.5 whitespace-pre-line text-sm text-content sm:mt-0"
            v-text="position.hardSkills ?? '-'"
          />
        </div>

        <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
          <CommonSectionTitle
            :icon="positionSectionIcons.softSkills"
            :title="$t('model.position.sections.softSkills.title')"
          />
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.organisationSkills') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <CommonScale
              :value="position.organisationSkills"
              :max="100"
            />
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.teamSkills') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <CommonScale
              :value="position.teamSkills"
              :max="100"
            />
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.timeManagement') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <CommonScale
              :value="position.timeManagement"
              :max="100"
            />
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.communicationSkills') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <CommonScale
              :value="position.communicationSkills"
              :max="100"
            />
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.leadership') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <CommonScale
              :value="position.leadership"
              :max="100"
            />
          </dd>
        </div>

        <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
          <CommonSectionTitle
            :icon="positionSectionIcons.languageSkills"
            :title="$t('model.position.sections.languageSkills.title')"
          />
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.languageSkills') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <ul
              v-if="position.languageRequirements.length > 0"
              class="pl-3 list-disc"
            >
              <li
                v-for="requirement in position.languageRequirements"
                :key="requirement.language.value"
              >
                {{ requirement.language.label }} ({{ requirement.level.label }})
              </li>
            </ul>
            <span v-else>-</span>
          </dd>
        </div>

        <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
          <CommonSectionTitle
            :icon="positionSectionIcons.recruitment"
            :title="$t('model.position.sections.recruitment.title')"
          />
        </div>
        <div>
          <PositionRequirementList :requirements="position.requirements" />
        </div>

        <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
          <CommonSectionTitle
            :icon="positionSectionIcons.share"
            :title="$t('model.position.sections.share.title')"
          />
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.externName') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.externName }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.shareSalary') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.shareSalary ? $t('common.boolean.yes') : $t('common.boolean.no') }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.shareContact') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.shareContact ? $t('common.boolean.yes') : $t('common.boolean.no') }}
          </dd>
        </div>

        <div class="border-t border-line px-4.5 pt-4 pb-2 first:border-t-0">
          <CommonSectionTitle
            :icon="positionSectionIcons.other"
            :title="$t('model.position.sections.other')"
          />
        </div>
        <div class="px-4.5 py-1.75">
          <dt class="text-sm text-muted">
            {{ $t('model.common.tags') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <div
              v-if="position.tags.length > 0"
              class="flex flex-wrap items-center -ml-1 -mt-1"
            >
              <CommonBadge
                v-for="(tag, index) in position.tags"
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
            {{ $t('model.position.note') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.note ?? '-' }}
          </dd>
        </div>
      </dl>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { positionSectionIcons } from '~/config/icons'
import type { PositionShow } from '~/repositories/resources'

withDefaults(defineProps<{
  position: PositionShow
  excludeHeader?: boolean
}>(), {
  excludeHeader: false,
})
</script>
