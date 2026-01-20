<template>
  <ul
    v-if="requirements.length > 0"
    class="divide-y divide-gray-200"
  >
    <li
      v-for="requirement in requirements"
      :key="requirement.id"
      class="p-3 flex flex-wrap items-center gap-2 text-sm"
    >
      <span class="flex-1 min-w-0 text-gray-900">
        {{ requirement.text }}
      </span>
      <CommonBadge
        :label="$t(`model.positionRequirement.categories.${requirement.category}`)"
        variant="secondary"
      />
      <CommonBadge
        :label="$t(`model.positionRequirement.importances.${requirement.importance}`)"
        variant="info"
      />
      <CommonBadge
        v-if="requirement.mandatory"
        :label="$t('model.positionRequirement.mandatory')"
        variant="warning"
      />
    </li>
  </ul>
  <p
    v-else
    class="p-3 text-sm text-gray-500"
  >
    {{ $t('component.position.requirements.empty') }}
  </p>
</template>

<script setup lang="ts">
import type { PositionRequirement } from '~/repositories/resources'

defineProps<{
  requirements: PositionRequirement[]
}>()
</script>
