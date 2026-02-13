<template>
  <span>
    <template
      v-for="(part, index) in parts"
      :key="index"
    >
      <mark
        v-if="part.highlighted"
        class="rounded-sm bg-yellow-100 text-inherit"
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
