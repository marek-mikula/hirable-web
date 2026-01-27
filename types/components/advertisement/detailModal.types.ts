import type { Advertisement } from '~/repositories/resources'

export interface AdvertisementDetailModalExpose {
  open(advertisement: Advertisement): void
  close(): void
}
