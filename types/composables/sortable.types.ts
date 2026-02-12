import type Sortable from 'sortablejs'
import type { MaybeRefOrGetter } from 'vue'

export type SortableMoveEvent = {
  item: HTMLElement
  from: HTMLElement
  to: HTMLElement
  oldIndex: number
  newIndex: number
}

export type UseSortableOptions = Omit<Sortable.Options, 'disabled' | 'onUpdate' | 'onAdd'> & {
  disabled?: MaybeRefOrGetter<boolean>
  onUpdate?: (event: SortableMoveEvent) => void
  onAdd?: (event: SortableMoveEvent) => void
}
