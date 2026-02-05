import type { GeneratedAdvertisement, User } from '~/repositories/resources'
import type { ADVERTISEMENT_LENGTH, ADVERTISEMENT_TONE, ADVERTISEMENT_VERSION_SOURCE } from '~/types/enums'

export type GenerateModalVersion = GeneratedAdvertisement & {
  id: number | null
  source: ADVERTISEMENT_VERSION_SOURCE | 'current'
  tone: ADVERTISEMENT_TONE | null
  length: ADVERTISEMENT_LENGTH | null
  message: string | null
  user: User | null
}

export interface AdvertisementGenerateModalExpose {
  open(current: GeneratedAdvertisement | null): void
  close(): void
}
