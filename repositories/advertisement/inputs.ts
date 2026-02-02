import type { ADVERTISEMENT_LENGTH, ADVERTISEMENT_TONE } from '~/types/enums'
import type { GeneratedAdvertisement } from '~/repositories/resources'

export type PublicationData = {
  id?: number
  channel: string | null
  label: string | null
  validFrom: string | null
  validTo: string | null
}

export type GenerateData = {
  tone: ADVERTISEMENT_TONE | null
  length: ADVERTISEMENT_LENGTH | null
  message: string | null
  advertisement: GeneratedAdvertisement | null
}

export type StoreData = {
  title: string | null
  content: string | null
  validFrom: string | null
  validTo: string | null
  shareSalary: boolean | null
  shareContact: boolean | null
  image: File | null
  publications: PublicationData[]
}
