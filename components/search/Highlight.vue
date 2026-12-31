<template>
  <span>
    <template
      v-for="(part, index) in parts"
      :key="index"
    >
      <mark
        v-if="part.highlighted"
        class="rounded-full bg-warning/20 font-medium text-content"
      >{{ part.text }}</mark>
      <template v-else>{{ part.text }}</template>
    </template>
  </span>
</template>

<script setup lang="ts">
import { highlightSearchWords } from '~/functions/globalSearch'

const props = defineProps<{
  text: string
  query: string
}>()

const parts = computed(() => highlightSearchWords(props.text, props.query))
</script>
