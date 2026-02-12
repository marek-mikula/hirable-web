import type { Ref } from 'vue'

export type UseHorizontalScroll = {
  canScrollLeft: Ref<boolean>
  canScrollRight: Ref<boolean>
  update: () => void
  scrollLeft: () => void
  scrollRight: () => void
}
