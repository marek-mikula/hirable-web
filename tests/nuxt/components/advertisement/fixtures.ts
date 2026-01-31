import type { AdvertisementList, AdvertisementPublication, AdvertisementShow, PositionShow } from '~/repositories/resources'
import { ADVERTISEMENT_STATE, POSITION_STATE } from '~/types/enums'

export function position(overrides: Partial<PositionShow> = {}): PositionShow {
  return {
    id: 3,
    name: 'Developer',
    state: POSITION_STATE.OPENED,
    shareSalary: true,
    shareContact: false,
    ...overrides,
  } as PositionShow
}

export function advertisementShow(overrides: Partial<AdvertisementShow> = {}): AdvertisementShow {
  return {
    id: 10,
    positionId: 3,
    state: ADVERTISEMENT_STATE.DRAFT,
    title: 'Senior developer wanted',
    content: '<p>Join us</p>',
    validFrom: null,
    validTo: null,
    shareSalary: null,
    shareContact: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    user: null,
    image: null,
    publications: [],
    ...overrides,
  }
}

export function advertisementList(overrides: Partial<AdvertisementList> = {}): AdvertisementList {
  return {
    id: 10,
    positionId: 3,
    state: ADVERTISEMENT_STATE.DRAFT,
    title: 'Senior developer wanted',
    validFrom: null,
    validTo: null,
    shareSalary: null,
    shareContact: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    user: null,
    hasImage: false,
    publications: [],
    position: position(),
    ...overrides,
  }
}

export function advertisementPublication(overrides: Partial<AdvertisementPublication> = {}): AdvertisementPublication {
  return {
    id: 20,
    channel: { id: 1, key: 'facebook', name: 'Facebook', isCustom: false },
    label: null,
    validFrom: null,
    validTo: null,
    link: 'http://localhost:3000/apply?token=ad.abc',
    isAvailable: true,
    ...overrides,
  }
}
