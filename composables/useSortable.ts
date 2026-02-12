import Sortable from 'sortablejs'
import type { Ref } from 'vue'
import type { SortableMoveEvent, UseSortableOptions } from '~/types/composables/sortable.types'

// SortableJS moves DOM nodes by itself, which breaks the virtual DOM of Vue,
// so every move is reverted and the caller changes its reactive data instead
function revertMove(event: Sortable.SortableEvent): SortableMoveEvent {
  const oldIndex = event.oldIndex ?? 0
  const newIndex = event.newIndex ?? 0

  event.item.remove()
  event.from.insertBefore(event.item, event.from.children[oldIndex] ?? null)

  return {
    item: event.item,
    from: event.from,
    to: event.to,
    oldIndex,
    newIndex,
  }
}

export const useSortable = (element: Ref<HTMLElement | null | undefined>, options: UseSortableOptions = {}): void => {
  let sortable: Sortable | null = null

  function destroy(): void {
    sortable?.destroy()
    sortable = null
  }

  watch(element, (el) => {
    destroy()

    if (!el) {
      return
    }

    const { disabled, scroll, onUpdate, onAdd, ...sortableOptions } = options

    sortable = Sortable.create(el, {
      animation: 200,
      ...sortableOptions,
      disabled: toValue(disabled) ?? false,
      scroll: toValue(scroll) ?? true,
      onUpdate: (event) => {
        onUpdate?.(revertMove(event))
      },
      onAdd: (event) => {
        onAdd?.(revertMove(event))
      },
    })
  }, { immediate: true, flush: 'post' })

  watch(() => toValue(options.disabled), (disabled) => {
    sortable?.option('disabled', disabled ?? false)
  })

  watch(() => toValue(options.scroll), (scroll) => {
    sortable?.option('scroll', scroll ?? true)
  })

  onBeforeUnmount(destroy)
}
