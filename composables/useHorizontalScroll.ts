import type { Ref } from 'vue'
import type { UseHorizontalScroll } from '~/types/composables/horizontalScroll.types'

export const useHorizontalScroll = (element: Ref<HTMLElement | null | undefined>, step: number): UseHorizontalScroll => {
  const canScrollLeft = ref<boolean>(false)
  const canScrollRight = ref<boolean>(false)

  let resizeObserver: ResizeObserver | null = null
  let observedElement: HTMLElement | null = null

  function update(): void {
    const el = element.value

    canScrollLeft.value = !!el && el.scrollLeft > 0
    canScrollRight.value = !!el && Math.ceil(el.scrollLeft + el.clientWidth) < el.scrollWidth
  }

  function scrollBy(left: number): void {
    element.value?.scrollBy({ left, behavior: 'smooth' })
  }

  function stopObserving(): void {
    observedElement?.removeEventListener('scroll', update)
    resizeObserver?.disconnect()
    observedElement = null
    resizeObserver = null
  }

  watch(element, (el) => {
    stopObserving()

    if (el) {
      observedElement = el
      el.addEventListener('scroll', update, { passive: true })
      resizeObserver = new ResizeObserver(update)
      resizeObserver.observe(el)
    }

    update()
  }, { immediate: true, flush: 'post' })

  function scrollLeft(): void {
    scrollBy(-step)
  }

  function scrollRight(): void {
    scrollBy(step)
  }

  onBeforeUnmount(stopObserving)

  return {
    canScrollLeft,
    canScrollRight,
    update,
    scrollLeft,
    scrollRight,
  }
}
