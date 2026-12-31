<template>
  <div class="flex items-center space-x-2">
    <span class="w-[25px] text-sm tabular-nums">{{ value }}</span>
    <div class="flex-1 min-w-0 flex w-full h-1.75 bg-canvas rounded-full overflow-hidden">
      <div
        class="rounded-full bg-accent transition duration-500"
        :style="`width: ${percentage}%`"
      />
    </div>
    <span class="w-[25px] text-sm tabular-nums">{{ max }}</span>
  </div>
</template>

<script lang="ts" setup>
const props = withDefaults(defineProps<{
  value: number
  min?: number
  max?: number
}>(), {
  min: 0,
  max: 5,
})

const percentage = computed<number>(() => {
  return Math.max((props.value - props.min) / (props.max - props.min) * 100, 0)
})
</script>
