<template>
  <div>
    <span
      :class="[sizeClass || '', 'inline-flex items-center justify-center rounded-full bg-primary-500']"
    >
      <span :class="[textClass || '', 'font-medium leading-none text-on-solid']">
        {{ initials(fullName ?? user.fullName) }}
      </span>
    </span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  sizeClass?: string
  textClass?: string
  fullName?: string
}>()

const { user } = useAuth<true>()
</script>
