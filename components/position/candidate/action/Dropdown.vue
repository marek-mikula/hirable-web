<template>
  <CommonDropdown>
    <template #button="{ open }">
      <CommonButton
        v-tooltip="$t('model.positionCandidate.actions')"
        variant="secondary"
        :size="1"
        :icon="BoltIcon"
        :disabled="disabled"
        @click="open"
      />
    </template>

    <template #list="{ close }">
      <CommonDropdownMenu width="w-60">
        <template
          v-if="showMenu1"
          #menu1
        >
          <CommonDropdownButton
            v-for="action in allowedActions"
            :key="action"
            @click="close(() => emit('createAction', action))"
          >
            <component
              :is="positionCandidateActionIcons[action]"
              class="size-4 shrink-0"
            />
            {{ $t(`model.positionCandidateAction.types.${action}`) }}
          </CommonDropdownButton>
        </template>
        <template
          v-if="showMenu2"
          #menu2
        >
          <CommonDropdownButton
            v-if="policy.positionCandidateShare.store(props.positionCandidate, props.position)"
            @click="close(() => emit('share'))"
          >
            <component
              :is="positionCandidateOtherActionIcons.share"
              class="size-4 shrink-0"
            />
            {{ $t('model.positionCandidate.otherActions.share') }}
          </CommonDropdownButton>
          <CommonDropdownButton
            v-if="policy.positionCandidateEvaluation.request(props.positionCandidate, props.position)"
            @click="close(() => emit('requestEvaluation'))"
          >
            <component
              :is="positionCandidateOtherActionIcons.requestEvaluation"
              class="size-4 shrink-0"
            />
            {{ $t('model.positionCandidate.otherActions.requestEvaluation') }}
          </CommonDropdownButton>
          <CommonDropdownButton
            v-if="policy.positionCandidateEvaluation.store(props.positionCandidate, props.position)"
            @click="close(() => emit('evaluate'))"
          >
            <component
              :is="positionCandidateOtherActionIcons.evaluate"
              class="size-4 shrink-0"
            />
            {{ $t('model.positionCandidate.otherActions.evaluate') }}
          </CommonDropdownButton>
          <CommonDropdownButton
            v-if="policy.interview.store(props.positionCandidate, props.position)"
            @click="close(() => emit('generateInterview'))"
          >
            <component
              :is="positionCandidateOtherActionIcons.generateInterview"
              class="size-4 shrink-0"
            />
            {{ $t('model.positionCandidate.otherActions.generateInterview') }}
          </CommonDropdownButton>
        </template>
        <template
          v-if="policy.positionCandidate.update(props.positionCandidate, props.position)"
          #menu3
        >
          <CommonDropdownButton @click="close(() => emit('move'))">
            <component
              :is="positionCandidateOtherActionIcons.move"
              class="size-4 shrink-0"
            />
            {{ $t('model.positionCandidate.otherActions.move') }}
          </CommonDropdownButton>
        </template>
      </CommonDropdownMenu>
    </template>
  </CommonDropdown>
</template>

<script setup lang="ts">
import { BoltIcon } from '@heroicons/vue/24/outline'
import { positionCandidateActionIcons, positionCandidateOtherActionIcons } from '~/config/icons'
import { ACTION_TYPE } from '~/types/enums'
import { getEnumValues } from '~/functions/common'
import { isActionAllowedInStep } from '~/functions/action'
import type { PositionCandidate, PositionShow } from '~/repositories/resources'

const props = defineProps<{
  position: PositionShow
  positionCandidate: PositionCandidate
  disabled: boolean
}>()

const emit = defineEmits<{
  (e: 'createAction', action: ACTION_TYPE): void
  (e: 'share' | 'evaluate' | 'requestEvaluation' | 'generateInterview' | 'move'): void
}>()

const policy = usePolicy()

const showMenu1 = computed<boolean>(() => {
  return policy.positionCandidateAction.store(props.positionCandidate, props.position)
})

const showMenu2 = computed<boolean>(() => {
  return policy.positionCandidateShare.store(props.positionCandidate, props.position)
    || policy.positionCandidateEvaluation.request(props.positionCandidate, props.position)
    || policy.positionCandidateEvaluation.store(props.positionCandidate, props.position)
    || policy.interview.store(props.positionCandidate, props.position)
})

const allowedActions = computed<ACTION_TYPE[]>(() => {
  return getEnumValues(ACTION_TYPE).filter(item => isActionAllowedInStep(item, props.positionCandidate.step))
})
</script>
