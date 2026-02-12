import type Sortable from 'sortablejs'
import type { MaybeRefOrGetter } from 'vue'

export type SortableMoveEvent = {
  item: HTMLElement
  from: HTMLElement
  to: HTMLElement
  oldIndex: number
  newIndex: number
}

export type UseSortableOptions = Omit<Sortable.Options, 'disabled' | 'scroll' | 'onUpdate' | 'onAdd'> & {
  disabled?: MaybeRefOrGetter<boolean>
  scroll?: MaybeRefOrGetter<HTMLElement | boolean | null>
  onUpdate?: (event: SortableMoveEvent) => void
  onAdd?: (event: SortableMoveEvent) => void
}
