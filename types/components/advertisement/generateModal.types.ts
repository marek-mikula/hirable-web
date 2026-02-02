import type { GeneratedAdvertisement } from '~/repositories/resources'
import type { ADVERTISEMENT_LENGTH, ADVERTISEMENT_TONE } from '~/types/enums'

export type AdvertisementVersionSource = 'current' | 'generated' | 'revised'

export type AdvertisementVersion = GeneratedAdvertisement & {
  source: AdvertisementVersionSource
  tone: ADVERTISEMENT_TONE | null
  length: ADVERTISEMENT_LENGTH | null
  message: string | null
}

export interface AdvertisementGenerateModalExpose {
  open(current: GeneratedAdvertisement | null): void
  close(): void
}
