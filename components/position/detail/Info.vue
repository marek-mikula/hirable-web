<template>
  <div class="space-y-3 lg:space-y-4">
    <div class="overflow-hidden rounded-section border border-line bg-surface">
      <dl class="pb-3">
        <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
          <CommonSectionTitle
            class="flex-1"
            :icon="positionSectionIcons.info"
            :title="$t('model.position.sections.info')"
          />
          <CommonButton
            v-if="policy.position.update(position)"
            v-tooltip="$t('common.action.edit')"
            variant="blank"
            class="shrink-0"
            :size="1"
            :icon="PencilIcon"
            @click="editSectionModal = POSITION_SECTION.INFO"
          />
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.name') }}
          </dt>
          <dd class="relative mt-0.5 text-sm text-content sm:mt-0">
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
        <div
          v-if="shouldShowAddress"
          class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4"
        >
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
      </dl>
    </div>

    <div class="overflow-hidden rounded-section border border-line bg-surface">
      <dl class="pb-3">
        <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
          <CommonSectionTitle
            class="flex-1"
            :icon="positionSectionIcons.roles"
            :title="$t('model.position.sections.roles')"
          />
          <CommonButton
            v-if="policy.position.update(position)"
            v-tooltip="$t('common.action.edit')"
            variant="blank"
            class="shrink-0"
            :size="1"
            :icon="PencilIcon"
            @click="editSectionModal = POSITION_SECTION.ROLES"
          />
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.common.owner') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            {{ position.owner.label }}
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.hiringManagers') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <ul
              v-if="position.hiringManagers.length > 0"
              class="pl-3 list-disc"
            >
              <li
                v-for="hm in position.hiringManagers"
                :key="hm.id"
              >
                {{ hm.label }}
              </li>
            </ul>
            <span v-else>-</span>
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.recruiters') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <ul
              v-if="position.recruiters.length > 0"
              class="pl-3 list-disc"
            >
              <li
                v-for="recruiter in position.recruiters"
                :key="recruiter.id"
              >
                {{ recruiter.label }}
              </li>
            </ul>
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
            :icon="positionSectionIcons.approval"
            :title="$t('model.position.sections.approval')"
          />
          <div class="flex items-center space-x-2">
            <CommonButton
              v-if="position.approvals.length > 0"
              v-tooltip="$t('modal.position.approvalHistory.title')"
              variant="blank"
              class="shrink-0"
              :size="1"
              :icon="UsersIcon"
              @click="approvalHistoryModal = true"
            />
          </div>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.approvers') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <ul
              v-if="position.approvers.length > 0"
              class="pl-3 list-disc"
            >
              <li
                v-for="approver in position.approvers"
                :key="approver.id"
              >
                {{ approver.label }}
              </li>
            </ul>
            <span v-else>-</span>
          </dd>
        </div>
        <div class="px-4.5 py-1.75 sm:grid sm:grid-cols-[10.75rem_minmax(0,1fr)] sm:gap-4">
          <dt class="text-sm text-muted">
            {{ $t('model.position.externalApprovers') }}
          </dt>
          <dd class="mt-0.5 text-sm text-content sm:mt-0">
            <ul
              v-if="position.externalApprovers.length > 0"
              class="pl-3 list-disc"
            >
              <li
                v-for="externalApprover in position.externalApprovers"
                :key="externalApprover.id"
              >
                {{ externalApprover.label }}
              </li>
            </ul>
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
            :icon="positionSectionIcons.offer"
            :title="$t('model.position.sections.offer')"
          />
          <CommonButton
            v-if="policy.position.update(position)"
            v-tooltip="$t('common.action.edit')"
            variant="blank"
            class="shrink-0"
            :size="1"
            :icon="PencilIcon"
            @click="editSectionModal = POSITION_SECTION.OFFER"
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
      </dl>
    </div>

    <div class="overflow-hidden rounded-section border border-line bg-surface">
      <dl class="pb-3">
        <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
          <CommonSectionTitle
            class="flex-1"
            :icon="positionSectionIcons.hardSkills"
            :title="$t('model.position.sections.hardSkills')"
          />
          <CommonButton
            v-if="policy.position.update(position)"
            v-tooltip="$t('common.action.edit')"
            variant="blank"
            class="shrink-0"
            :size="1"
            :icon="PencilIcon"
            @click="editSectionModal = POSITION_SECTION.HARD_SKILLS"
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
      </dl>
    </div>

    <div class="overflow-hidden rounded-section border border-line bg-surface">
      <dl class="pb-3">
        <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
          <CommonSectionTitle
            class="flex-1"
            :icon="positionSectionIcons.softSkills"
            :title="$t('model.position.sections.softSkills.title')"
          />
          <CommonButton
            v-if="policy.position.update(position)"
            v-tooltip="$t('common.action.edit')"
            variant="blank"
            class="shrink-0"
            :size="1"
            :icon="PencilIcon"
            @click="editSectionModal = POSITION_SECTION.SOFT_SKILLS"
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
      </dl>
    </div>

    <div class="overflow-hidden rounded-section border border-line bg-surface">
      <dl class="pb-3">
        <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
          <CommonSectionTitle
            class="flex-1"
            :icon="positionSectionIcons.languageSkills"
            :title="$t('model.position.sections.languageSkills.title')"
          />
          <CommonButton
            v-if="policy.position.update(position)"
            v-tooltip="$t('common.action.edit')"
            variant="blank"
            class="shrink-0"
            :size="1"
            :icon="PencilIcon"
            @click="editSectionModal = POSITION_SECTION.LANGUAGE_SKILLS"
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
      </dl>
    </div>

    <div class="overflow-hidden rounded-section border border-line bg-surface">
      <dl class="pb-3">
        <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
          <CommonSectionTitle
            class="flex-1"
            :icon="positionSectionIcons.recruitment"
            :title="$t('model.position.sections.recruitment.title')"
          />
          <CommonButton
            v-if="policy.position.update(position)"
            v-tooltip="$t('common.action.edit')"
            variant="blank"
            class="shrink-0"
            :size="1"
            :icon="PencilIcon"
            @click="editSectionModal = POSITION_SECTION.RECRUITMENT"
          />
        </div>
        <div>
          <PositionRequirementList :requirements="position.requirements" />
        </div>
      </dl>
    </div>

    <div class="overflow-hidden rounded-section border border-line bg-surface">
      <dl class="pb-3">
        <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
          <CommonSectionTitle
            class="flex-1"
            :icon="positionSectionIcons.share"
            :title="$t('model.position.sections.share.title')"
          />
          <CommonButton
            v-if="policy.position.update(position)"
            v-tooltip="$t('common.action.edit')"
            variant="blank"
            class="shrink-0"
            :size="1"
            :icon="PencilIcon"
            @click="editSectionModal = POSITION_SECTION.SHARE"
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
      </dl>
    </div>

    <div class="overflow-hidden rounded-section border border-line bg-surface">
      <dl class="pb-3">
        <div class="border-t border-line flex min-h-13 items-center gap-2 px-4.5 pt-2 pb-1 first:border-t-0 lg:min-h-0 lg:pt-4 lg:pb-2">
          <CommonSectionTitle
            class="flex-1"
            :icon="positionSectionIcons.other"
            :title="$t('model.position.sections.other')"
          />
          <CommonButton
            v-if="policy.position.update(position)"
            v-tooltip="$t('common.action.edit')"
            variant="blank"
            class="shrink-0"
            :size="1"
            :icon="PencilIcon"
            @click="editSectionModal = POSITION_SECTION.OTHER"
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
        <div class="px-4.5 py-1.75">
          <dt class="text-sm text-muted">
            {{ $t('model.position.files') }}
          </dt>
          <dd
            v-if="position.files.length > 0"
            class="mt-2 sm:col-span-2 space-y-1"
          >
            <CommonFile
              v-for="file in position.files"
              :key="file.id"
              :file="file"
              :disable-edit="!policy.position.update(position)"
              @delete="onDeleteFile"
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

    <LazyPositionDetailEditModal
      v-if="policy.position.update(position)"
      :position="position"
      :section="editSectionModal"
      @close="editSectionModal = null"
      @update="onUpdate"
    />

    <LazyPositionApprovalHistoryModal
      v-if="position.approvals.length > 0"
      :position="position"
      :open="approvalHistoryModal"
      @close="approvalHistoryModal = false"
    />
  </div>
</template>

<script lang="ts" setup>
import { positionSectionIcons } from '~/config/icons'
import _ from 'lodash'
import type { PositionShow, File as FileResource } from '~/repositories/resources'
import { PencilIcon, UsersIcon } from '@heroicons/vue/24/outline'
import { POSITION_SECTION } from '~/types/enums'

const props = defineProps<{
  position: PositionShow
}>()

const emit = defineEmits<{
  (e: 'update', position: PositionShow): void
}>()

const toaster = useToaster()
const policy = usePolicy()

const editSectionModal = ref<POSITION_SECTION | null>(null)
const approvalHistoryModal = ref<boolean>(false)

const shouldShowAddress = computed<boolean>(() => {
  const employmentForms = _.map(props.position.employmentForms, 'value')
  return employmentForms.includes('on_site') || employmentForms.includes('hybrid')
})

async function onDeleteFile(file: FileResource): Promise<void> {
  emit('update', {
    ...props.position,
    files: props.position.files.filter(item => item.id !== file.id),
  })

  await toaster.success({
    title: 'toast.file.delete',
  })
}

function onUpdate(position: PositionShow): void {
  editSectionModal.value = null
  emit('update', position)
}
</script>
