import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import type { UseHorizontalScroll } from '~/types/composables/horizontalScroll.types'

function setScrollSize(element: HTMLElement, scrollLeft: number, clientWidth: number, scrollWidth: number): void {
  Object.defineProperty(element, 'scrollLeft', { configurable: true, value: scrollLeft })
  Object.defineProperty(element, 'clientWidth', { configurable: true, value: clientWidth })
  Object.defineProperty(element, 'scrollWidth', { configurable: true, value: scrollWidth })
}

async function mountWithHorizontalScroll() {
  let horizontalScroll: UseHorizontalScroll | null = null
  const element = ref<HTMLElement | null>(null)

  const wrapper = await mountSuspended(defineComponent({
    setup() {
      horizontalScroll = useHorizontalScroll(element, 300)

      return () => h('div', { ref: element })
    },
  }))

  return { wrapper, element: element.value!, horizontalScroll: horizontalScroll! }
}

describe('useHorizontalScroll', () => {
  it('detects whether the element can be scrolled to the left or to the right', async () => {
    const { element, horizontalScroll } = await mountWithHorizontalScroll()

    setScrollSize(element, 0, 500, 1200)
    horizontalScroll.update()

    expect(horizontalScroll.canScrollLeft.value).toBe(false)
    expect(horizontalScroll.canScrollRight.value).toBe(true)

    setScrollSize(element, 700, 500, 1200)
    element.dispatchEvent(new Event('scroll'))

    expect(horizontalScroll.canScrollLeft.value).toBe(true)
    expect(horizontalScroll.canScrollRight.value).toBe(false)
  })

  it('scrolls the element by the given step', async () => {
    const { element, horizontalScroll } = await mountWithHorizontalScroll()
    const scrollBy = vi.fn()
    element.scrollBy = scrollBy

    horizontalScroll.scrollRight()
    horizontalScroll.scrollLeft()

    expect(scrollBy).toHaveBeenNthCalledWith(1, { left: 300, behavior: 'smooth' })
    expect(scrollBy).toHaveBeenNthCalledWith(2, { left: -300, behavior: 'smooth' })
  })
})
