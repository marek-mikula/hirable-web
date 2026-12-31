<template>
  <span class="inline-flex items-center gap-x-2.5 font-bold">
    <img
      src="~/assets/images/logo.svg"
      alt=""
      :class="['shrink-0', iconSize]"
    >
    <span>{{ appName }}</span>
  </span>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{
  iconSize?: string
}>(), {
  iconSize: 'size-7',
})

const { appName } = useAppConfig()
</script>
