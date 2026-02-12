import { mountSuspended } from '@nuxt/test-utils/runtime'
import type Sortable from 'sortablejs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import type { SortableMoveEvent } from '~/types/composables/sortable.types'

const { create, option, destroy, createdOptions } = vi.hoisted(() => ({
  create: vi.fn(),
  option: vi.fn(),
  destroy: vi.fn(),
  createdOptions: { value: null as Sortable.Options | null },
}))

vi.mock('sortablejs', () => ({
  default: {
    create: create.mockImplementation((_el: HTMLElement, options: Sortable.Options) => {
      createdOptions.value = options
      return { option, destroy }
    }),
  },
}))

function list(ids: string[]): HTMLElement {
  const element = document.createElement('ul')

  for (const id of ids) {
    const item = document.createElement('li')
    item.dataset.id = id
    element.appendChild(item)
  }

  return element
}

function ids(element: HTMLElement): string[] {
  return Array.from(element.children).map(child => (child as HTMLElement).dataset.id!)
}

async function mountWithSortable(onUpdate: (event: SortableMoveEvent) => void, onAdd: (event: SortableMoveEvent) => void, disabled = ref(false), scroll = ref<HTMLElement | null>(null)) {
  return mountSuspended(defineComponent({
    setup() {
      const element = ref<HTMLElement | null>(null)

      useSortable(element, { group: 'items', disabled, scroll, onUpdate, onAdd })

      return () => h('ul', { ref: element })
    },
  }))
}

describe('useSortable', () => {
  afterEach(() => {
    vi.clearAllMocks()
  })

  it('creates the sortable instance with the given options', async () => {
    await mountWithSortable(vi.fn(), vi.fn())

    expect(create).toHaveBeenCalledOnce()
    expect(createdOptions.value).toMatchObject({ group: 'items', disabled: false, scroll: true, animation: 200 })
  })

  it('reverts the dom move within a list and passes the indexes to the callback', async () => {
    const onUpdate = vi.fn()
    await mountWithSortable(onUpdate, vi.fn())

    const element = list(['a', 'c', 'b'])
    const item = element.children[2] as HTMLElement

    createdOptions.value!.onUpdate!({ item, from: element, to: element, oldIndex: 1, newIndex: 2 } as unknown as Sortable.SortableEvent)

    expect(ids(element)).toEqual(['a', 'b', 'c'])
    expect(onUpdate).toHaveBeenCalledWith(expect.objectContaining({ item, oldIndex: 1, newIndex: 2 }))
  })

  it('reverts the dom move between lists and passes both lists to the callback', async () => {
    const onAdd = vi.fn()
    await mountWithSortable(vi.fn(), onAdd)

    const from = list(['a', 'c'])
    const to = list(['b', 'x', 'd'])
    const item = to.children[1] as HTMLElement

    createdOptions.value!.onAdd!({ item, from, to, oldIndex: 1, newIndex: 1 } as unknown as Sortable.SortableEvent)

    expect(ids(from)).toEqual(['a', 'x', 'c'])
    expect(ids(to)).toEqual(['b', 'd'])
    expect(onAdd).toHaveBeenCalledWith(expect.objectContaining({ item, from, to, oldIndex: 1, newIndex: 1 }))
  })

  it('updates the disabled option and destroys the instance on unmount', async () => {
    const disabled = ref(false)
    const wrapper = await mountWithSortable(vi.fn(), vi.fn(), disabled)

    disabled.value = true
    await nextTick()

    expect(option).toHaveBeenCalledWith('disabled', true)

    wrapper.unmount()

    expect(destroy).toHaveBeenCalledOnce()
  })

  it('updates the scroll container', async () => {
    const scroll = ref<HTMLElement | null>(null)
    await mountWithSortable(vi.fn(), vi.fn(), ref(false), scroll)

    const container = document.createElement('div')
    scroll.value = container
    await nextTick()

    expect(option).toHaveBeenCalledWith('scroll', container)
  })

  it('marks the document while dragging, so hover tooltips and popovers are hidden', async () => {
    await mountWithSortable(vi.fn(), vi.fn())

    createdOptions.value!.onStart!({} as Sortable.SortableEvent)
    expect(document.body.classList.contains('is-sorting')).toBe(true)

    createdOptions.value!.onEnd!({} as Sortable.SortableEvent)
    expect(document.body.classList.contains('is-sorting')).toBe(false)
  })

  it('does not touch the document without a sortable instance, which is the case during server-side rendering', async () => {
    const remove = vi.spyOn(document.body.classList, 'remove')

    const wrapper = await mountSuspended(defineComponent({
      setup() {
        useSortable(ref<HTMLElement | null>(null))

        return () => h('div')
      },
    }))

    wrapper.unmount()

    expect(create).not.toHaveBeenCalled()
    expect(remove).not.toHaveBeenCalled()

    remove.mockRestore()
  })
})
