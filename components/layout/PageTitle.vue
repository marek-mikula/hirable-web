<template>
  <div>
    <slot v-if="$slots.default" />

    <div class="md:flex md:items-center md:justify-between">
      <!-- page title with possible icon -->
      <div class="min-w-0 flex-1">
        <h2 class="flex items-center gap-2.5 text-title font-semibold text-content">
          <component
            :is="icon"
            v-if="icon"
            class="size-6 shrink-0 text-muted"
          />
          <span
            v-if="title"
            class="truncate"
          >
            {{ title }}
          </span>
          <slot name="afterTitle" />
        </h2>
        <p
          v-if="subtitle"
          class="mt-1 text-sm text-muted"
        >
          {{ subtitle }}
        </p>
      </div>

      <!-- page title actions -->
      <div
        v-if="$slots.actions"
        class="mt-3 flex flex-wrap gap-2 empty:hidden md:mt-0 md:ml-5"
      >
        <slot name="actions" />
      </div>
    </div>

    <slot name="after" />
  </div>
</template>

<script lang="ts" setup>
import type { AnyComponent } from '~/types/common'

defineProps<{
  icon?: AnyComponent
  title?: string
  subtitle?: string
}>()
</script>
