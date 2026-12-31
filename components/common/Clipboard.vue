<template>
  <button
    v-tooltip="$t('tooltip.common.clipboard')"
    type="button"
    class="touch-area rounded-item hover:underline"
    @click="handleClick"
  >
    {{ label ?? value }}
  </button>
</template>

<script setup lang="ts">
const props = defineProps<{
  value: string
  label?: string
}>()

const toaster = useToaster()

async function handleClick(): Promise<void> {
  await navigator.clipboard.writeText(props.value)
  await toaster.success({ title: 'toast.common.copiedToClipboard' })
}
</script>
