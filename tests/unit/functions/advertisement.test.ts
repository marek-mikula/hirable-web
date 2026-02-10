import { describe, expect, it } from 'vitest'
import { fromShareOption, getAdvertisementLink, getAdvertisementValidity, getAdvertisementVersionLabel, isSameAdvertisementText, toGenerateModalVersion, toVersionData, getChannelsUsedMoreThanOnce, getPublicationName, getPublicationValidity, getValidityRangeLabel, normalizeChannelName, toShareOption } from '~/functions/advertisement'
import type { Advertisement, AdvertisementList, AdvertisementVersion } from '~/repositories/resources'
import type { GenerateModalVersion } from '~/types/components/advertisement/generateModal.types'
import { ADVERTISEMENT_LENGTH, ADVERTISEMENT_SHARE_OPTION, ADVERTISEMENT_STATE, ADVERTISEMENT_TONE, ADVERTISEMENT_VALIDITY, ADVERTISEMENT_VERSION_SOURCE, POSITION_STATE } from '~/types/enums'

function advertisement(overrides: Partial<Advertisement> = {}): Advertisement {
  return {
    id: 1,
    positionId: 2,
    state: ADVERTISEMENT_STATE.ACTIVE,
    title: 'Senior developer',
    validFrom: null,
    validTo: null,
    shareSalary: null,
    shareContact: null,
    createdAt: '2026-11-01T10:00:00+01:00',
    updatedAt: '2026-11-01T10:00:00+01:00',
    ...overrides,
  }
}

describe('getAdvertisementValidity', () => {
  const today = '2026-11-12'

  it('returns scheduled when an active advertisement starts in the future', () => {
    expect(getAdvertisementValidity(advertisement({ validFrom: '2026-11-13' }), today)).toBe(ADVERTISEMENT_VALIDITY.SCHEDULED)
  })

  it('returns expired when an active advertisement ended in the past', () => {
    expect(getAdvertisementValidity(advertisement({ validTo: '2026-11-11' }), today)).toBe(ADVERTISEMENT_VALIDITY.EXPIRED)
  })

  it('returns null when today is inside the inclusive validity range', () => {
    expect(getAdvertisementValidity(advertisement({ validFrom: today, validTo: today }), today)).toBeNull()
  })

  it('returns null when the validity range is open', () => {
    expect(getAdvertisementValidity(advertisement(), today)).toBeNull()
  })

  it('returns null for advertisements that are not active', () => {
    expect(getAdvertisementValidity(advertisement({ state: ADVERTISEMENT_STATE.DRAFT, validTo: '2026-11-11' }), today)).toBeNull()
    expect(getAdvertisementValidity(advertisement({ state: ADVERTISEMENT_STATE.PAUSED, validFrom: '2026-11-13' }), today)).toBeNull()
  })
})

describe('toShareOption', () => {
  it('maps the nullable setting to a share option', () => {
    expect(toShareOption(null)).toBe(ADVERTISEMENT_SHARE_OPTION.INHERIT)
    expect(toShareOption(true)).toBe(ADVERTISEMENT_SHARE_OPTION.YES)
    expect(toShareOption(false)).toBe(ADVERTISEMENT_SHARE_OPTION.NO)
  })
})

describe('fromShareOption', () => {
  it('maps the share option to the nullable setting', () => {
    expect(fromShareOption(ADVERTISEMENT_SHARE_OPTION.INHERIT)).toBeNull()
    expect(fromShareOption(ADVERTISEMENT_SHARE_OPTION.YES)).toBe(true)
    expect(fromShareOption(ADVERTISEMENT_SHARE_OPTION.NO)).toBe(false)
  })
})

describe('getPublicationValidity', () => {
  it('inherits the advertisement interval when the publication has no dates', () => {
    expect(getPublicationValidity(
      { validFrom: '2026-11-01', validTo: '2026-11-30' },
      { validFrom: null, validTo: null },
    )).toEqual({ validFrom: '2026-11-01', validTo: '2026-11-30', isLimitedByAdvertisement: false })
  })

  it('keeps the publication interval when it lies inside the advertisement interval', () => {
    expect(getPublicationValidity(
      { validFrom: '2026-11-01', validTo: '2026-11-30' },
      { validFrom: '2026-11-05', validTo: '2026-11-20' },
    )).toEqual({ validFrom: '2026-11-05', validTo: '2026-11-20', isLimitedByAdvertisement: false })
  })

  it('cuts the publication end by an earlier advertisement end', () => {
    expect(getPublicationValidity(
      { validFrom: null, validTo: '2026-11-20' },
      { validFrom: null, validTo: '2026-11-25' },
    )).toEqual({ validFrom: null, validTo: '2026-11-20', isLimitedByAdvertisement: true })
  })

  it('cuts the publication start by a later advertisement start', () => {
    expect(getPublicationValidity(
      { validFrom: '2026-11-10', validTo: null },
      { validFrom: '2026-11-05', validTo: null },
    )).toEqual({ validFrom: '2026-11-10', validTo: null, isLimitedByAdvertisement: true })
  })

  it('keeps any publication interval when the advertisement is unlimited', () => {
    expect(getPublicationValidity(
      { validFrom: null, validTo: null },
      { validFrom: '2026-11-05', validTo: '2027-01-01' },
    )).toEqual({ validFrom: '2026-11-05', validTo: '2027-01-01', isLimitedByAdvertisement: false })
  })
})

describe('normalizeChannelName', () => {
  it('trims and lower-cases the channel name', () => {
    expect(normalizeChannelName('  FaceBook ')).toBe('facebook')
    expect(normalizeChannelName(null)).toBe('')
  })
})

describe('getChannelsUsedMoreThanOnce', () => {
  it('returns normalized names of channels used more than once', () => {
    expect(getChannelsUsedMoreThanOnce(['Facebook', 'LinkedIn', ' facebook', null, '', 'Jobs.cz'])).toEqual(['facebook'])
  })

  it('returns an empty list when every channel is used once', () => {
    expect(getChannelsUsedMoreThanOnce(['Facebook', 'LinkedIn'])).toEqual([])
  })
})

describe('getPublicationName', () => {
  const channel = { id: 1, key: 'facebook', name: 'Facebook', isCustom: false }

  it('returns the channel name with the label', () => {
    expect(getPublicationName({ channel, label: 'Brno' })).toBe('Facebook · Brno')
  })

  it('returns only the channel name without a label', () => {
    expect(getPublicationName({ channel, label: null })).toBe('Facebook')
  })
})

describe('getValidityRangeLabel', () => {
  const translate = (key: string, named: Record<string, string>) => `${key}${JSON.stringify(named)}`
  const formatDate = (date: string) => `d(${date})`

  it('describes every kind of the interval', () => {
    expect(getValidityRangeLabel({ validFrom: '2026-11-01', validTo: '2026-11-30' }, translate, formatDate))
      .toBe('model.advertisement.validityRange.range{"from":"d(2026-11-01)","to":"d(2026-11-30)"}')
    expect(getValidityRangeLabel({ validFrom: '2026-11-01', validTo: null }, translate, formatDate))
      .toBe('model.advertisement.validityRange.from{"from":"d(2026-11-01)"}')
    expect(getValidityRangeLabel({ validFrom: null, validTo: '2026-11-30' }, translate, formatDate))
      .toBe('model.advertisement.validityRange.to{"to":"d(2026-11-30)"}')
    expect(getValidityRangeLabel({ validFrom: null, validTo: null }, translate, formatDate))
      .toBe('model.advertisement.validityRange.unlimited{}')
  })
})

function modalVersion(overrides: Partial<GenerateModalVersion> = {}): GenerateModalVersion {
  return {
    id: null,
    title: 'Accountant',
    content: '<p>Join us</p>',
    source: ADVERTISEMENT_VERSION_SOURCE.GENERATED,
    tone: ADVERTISEMENT_TONE.FORMAL,
    length: ADVERTISEMENT_LENGTH.SHORT,
    message: null,
    user: null,
    ...overrides,
  }
}

describe('getAdvertisementVersionLabel', () => {
  const translate = (key: string): string => `[${key}]`

  it('labels the current text', () => {
    expect(getAdvertisementVersionLabel(modalVersion({ source: 'current', tone: null, length: null }), translate)).toBe('[modal.advertisement.generate.currentVersion]')
  })

  it('labels a generated version by its tone, length and note', () => {
    expect(getAdvertisementVersionLabel(modalVersion(), translate)).toBe('[model.advertisement.tones.formal], [model.advertisement.lengths.short]')
    expect(getAdvertisementVersionLabel(modalVersion({ message: 'Modern office' }), translate)).toBe('[model.advertisement.tones.formal], [model.advertisement.lengths.short], Modern office')
  })

  it('labels a revised version by its message', () => {
    expect(getAdvertisementVersionLabel(modalVersion({ source: ADVERTISEMENT_VERSION_SOURCE.REVISED, message: 'Shorter' }), translate)).toBe('Shorter')
  })
})

describe('toVersionData', () => {
  it('converts a generated version into the store payload', () => {
    expect(toVersionData(modalVersion({ id: 3, message: 'Modern office' }))).toEqual({
      source: ADVERTISEMENT_VERSION_SOURCE.GENERATED,
      tone: ADVERTISEMENT_TONE.FORMAL,
      length: ADVERTISEMENT_LENGTH.SHORT,
      message: 'Modern office',
      title: 'Accountant',
      content: '<p>Join us</p>',
    })
  })

  it('leaves out the current text', () => {
    expect(toVersionData(modalVersion({ source: 'current' }))).toBeNull()
  })
})

describe('toGenerateModalVersion', () => {
  it('keeps the stored version with its id and author', () => {
    const user = { id: 7, fullName: 'Jana Nováková' } as AdvertisementVersion['user']

    expect(toGenerateModalVersion({
      id: 3,
      source: ADVERTISEMENT_VERSION_SOURCE.REVISED,
      tone: null,
      length: null,
      message: 'Shorter',
      title: 'Accountant',
      content: '<p>Join us</p>',
      user,
      createdAt: '2026-11-13T10:00:00+01:00',
    })).toEqual(modalVersion({ id: 3, source: ADVERTISEMENT_VERSION_SOURCE.REVISED, tone: null, length: null, message: 'Shorter', user }))
  })
})

describe('isSameAdvertisementText', () => {
  it('compares the title and the content', () => {
    expect(isSameAdvertisementText({ title: 'A', content: '<p>B</p>' }, { title: 'A', content: '<p>B</p>' })).toBe(true)
    expect(isSameAdvertisementText({ title: null, content: '<p>B</p>' }, { title: '', content: '<p>B</p>' })).toBe(true)
    expect(isSameAdvertisementText({ title: 'A', content: '<p>B</p>' }, { title: 'A', content: '<p>C</p>' })).toBe(false)
    expect(isSameAdvertisementText({ title: 'A', content: '<p>B</p>' }, { title: 'X', content: '<p>B</p>' })).toBe(false)
  })
})

describe('getAdvertisementLink', () => {
  function advertisementList(state: POSITION_STATE): AdvertisementList {
    return { id: 10, positionId: 3, position: { id: 3, state } } as AdvertisementList
  }

  it.each([
    POSITION_STATE.OPENED,
    POSITION_STATE.CLOSED,
    POSITION_STATE.CANCELED,
  ])('returns the advertisement detail uri of a %s position', (state) => {
    expect(getAdvertisementLink(advertisementList(state))).toBe('/positions/3/advertisements/10')
  })

  it('does not return any uri for a position that has not been opened', () => {
    expect(getAdvertisementLink(advertisementList(POSITION_STATE.DRAFT))).toBeUndefined()
  })
})
