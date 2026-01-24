import type { AdvertisementShow } from '~/repositories/resources'

export interface AdvertisementDetailModalExpose {
  open(advertisement: AdvertisementShow): void
  close(): void
}
