<template>
  <div>
    <div class="flex flex-1 justify-between sm:hidden space-x-2">
      <CommonButton
        variant="secondary"
        :label="$t('common.table.previous')"
        @click="onPreviousPage"
      />
      <CommonButton
        variant="secondary"
        :label="$t('common.table.next')"
        @click="onNextPage"
      />
    </div>
    <div class="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
      <nav class="inline-flex gap-1.5">
        <!-- back button -->
        <button
          :disabled="pagination.currentPage === 1"
          type="button"
          class="touch-target relative inline-flex size-8 items-center justify-center rounded-control border border-strong bg-surface text-muted hover:bg-raised hover:text-content disabled:cursor-not-allowed disabled:bg-transparent disabled:text-subtle"
          @click="onPreviousPage"
        >
          <ChevronLeftIcon class="size-4" />
        </button>

        <template
          v-for="(page, index) in pages"
          :key="index"
        >
          <span
            v-if="page === null"
            class="inline-flex h-8 items-center px-1.5 text-control text-muted"
          >
            ...
          </span>
          <button
            v-else
            type="button"
            :class="[
              'touch-target h-8 min-w-8 rounded-control border px-2 text-control font-medium',
              page === pagination.currentPage ? 'border-transparent bg-primary text-on-solid' : 'border-strong bg-surface text-content hover:bg-raised',
            ]"
            @click="onChangePage(page)"
          >
            {{ page }}
          </button>
        </template>

        <!-- forward button -->
        <button
          :disabled="pagination.currentPage === pagination.lastPage"
          type="button"
          class="touch-target relative inline-flex size-8 items-center justify-center rounded-control border border-strong bg-surface text-muted hover:bg-raised hover:text-content disabled:cursor-not-allowed disabled:bg-transparent disabled:text-subtle"
          @click="onNextPage"
        >
          <ChevronRightIcon class="size-4" />
        </button>
      </nav>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
import type { PaginationMeta } from '~/repositories/resources'
import _ from 'lodash'

const props = defineProps<{
  pagination: PaginationMeta
}>()

const emit = defineEmits<{
  (e: 'changePage', page: number): void
}>()

const pages = computed<(number | null)[]>(() => {
  const step = 2
  const page = props.pagination.currentPage

  const fPage = 1
  const lPage = props.pagination.lastPage

  let result: (number | null)[]

  if ((fPage + 2) < (page - step)) {
    result = [1, null, ..._.times(step, i => page - (2 - i))]
  }
  else {
    result = [..._.times(page - 1, i => i + 1)]
  }

  // add current page
  result.push(page)

  if ((lPage - 2) > (page + step)) {
    result = [...result, ..._.times(step, i => page + i + 1), null, lPage]
  }
  else {
    result = [...result, ..._.times(lPage - page, i => page + i + 1)]
  }

  return result
})

function onChangePage(page: number): void {
  if (page === props.pagination.currentPage) {
    return
  }

  emit('changePage', page)
}

function onNextPage(): void {
  if (props.pagination.currentPage === props.pagination.lastPage) {
    return
  }

  emit('changePage', props.pagination.currentPage + 1)
}

function onPreviousPage(): void {
  if (props.pagination.currentPage === 1) {
    return
  }

  emit('changePage', props.pagination.currentPage - 1)
}
</script>
