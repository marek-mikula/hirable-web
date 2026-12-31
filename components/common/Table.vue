<template>
  <div class="overflow-hidden rounded-section border border-line bg-surface">
    <div class="overflow-auto">
      <table class="min-w-full border-spacing-0 border-separate">
        <thead class="sticky top-0 bg-raised">
          <tr>
            <th
              v-for="column in columns"
              :key="column.key"
              scope="col"
              class="whitespace-nowrap border-b border-line px-3.5 py-3 text-left text-xs font-medium text-muted"
            >
              {{ column.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <template v-if="loading">
            <tr>
              <td
                :colspan="columns.length"
                class="whitespace-nowrap px-3.5 py-3.25 text-sm text-muted"
              >
                <CommonLoader />
              </td>
            </tr>
          </template>
          <template v-else-if="items.length > 0">
            <tr
              v-for="(item, index) in items"
              :key="keyAttribute ? _.get(item, keyAttribute) : index"
              :class="['hover:bg-raised', {
                'hover:cursor-pointer': clickable,
              }]"
            >
              <td
                v-for="column in columns"
                :key="column.key"
                :class="['whitespace-nowrap border-line px-3.5 py-3.25 text-sm text-content', {
                  'border-b': index < (items.length - 1),
                }]"
                @click="(event) => onRowClick(event, item)"
              >
                <slot
                  :name="`${column.key}Slot`"
                  v-bind="{ column, item }"
                >
                  <span>{{ _.get(item, column.key) || '-' }}</span>
                </slot>
              </td>
            </tr>
          </template>
          <template v-else>
            <tr>
              <td
                :colspan="columns.length"
                class="whitespace-nowrap px-3.5 py-3.25 text-sm text-muted"
              >
                <slot name="empty">
                  {{ $t('common.table.empty') }}
                </slot>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script lang="ts" setup generic="T extends object">
import _ from 'lodash'

const props = defineProps<{
  columns: {
    key: string
    label: string
  }[]
  items: T[]
  keyAttribute?: string
  loading?: boolean
  clickable?: boolean
}>()

const emit = defineEmits<{
  (e: 'rowClick', item: T): void
}>()

function onRowClick(event: PointerEvent, item: T): void {
  if (!props.clickable) {
    return
  }

  const selection = window.getSelection()

  // user is trying to select something
  // => disable row click
  if (selection && selection.toString().length > 0) {
    return
  }

  const target = event.target as HTMLElement

  // these elements should be ignored when clicked
  if (['INPUT', 'A', 'BUTTON'].includes(target.tagName)) {
    return
  }

  // these elements should be ignored too
  if (target.closest('button') || target.closest('a')) {
    return
  }

  emit('rowClick', item)
}
</script>
