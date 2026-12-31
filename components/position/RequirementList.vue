<template>
  <ul
    v-if="requirements.length > 0"
    class="divide-y divide-line"
  >
    <li
      v-for="requirement in requirements"
      :key="requirement.id"
      class="px-4.5 py-2.5 flex flex-wrap items-center gap-2 text-sm"
    >
      <span class="flex-1 min-w-0 text-content">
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
    class="px-4.5 pt-1 pb-4 text-sm text-muted"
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
