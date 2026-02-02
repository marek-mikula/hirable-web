import { describe, expect, it } from 'vitest'
import { fromShareOption, getAdvertisementValidity, getAdvertisementVersionLabel, getChannelsUsedMoreThanOnce, getPublicationName, getPublicationValidity, getValidityRangeLabel, normalizeChannelName, toShareOption } from '~/functions/advertisement'
import type { Advertisement } from '~/repositories/resources'
import type { AdvertisementVersion } from '~/types/components/advertisement/generateModal.types'
import { ADVERTISEMENT_LENGTH, ADVERTISEMENT_SHARE_OPTION, ADVERTISEMENT_STATE, ADVERTISEMENT_TONE, ADVERTISEMENT_VALIDITY } from '~/types/enums'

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

describe('getAdvertisementVersionLabel', () => {
  const translate = (key: string): string => `[${key}]`

  function version(overrides: Partial<AdvertisementVersion> = {}): AdvertisementVersion {
    return {
      title: 'Accountant',
      content: '<p>Join us</p>',
      source: 'generated',
      tone: ADVERTISEMENT_TONE.FORMAL,
      length: ADVERTISEMENT_LENGTH.SHORT,
      message: null,
      ...overrides,
    }
  }

  it('labels the current text', () => {
    expect(getAdvertisementVersionLabel(version({ source: 'current', tone: null, length: null }), translate)).toBe('[modal.advertisement.generate.currentVersion]')
  })

  it('labels a generated version by its tone, length and note', () => {
    expect(getAdvertisementVersionLabel(version(), translate)).toBe('[model.advertisement.tones.formal], [model.advertisement.lengths.short]')
    expect(getAdvertisementVersionLabel(version({ message: 'Modern office' }), translate)).toBe('[model.advertisement.tones.formal], [model.advertisement.lengths.short], Modern office')
  })

  it('labels a revised version by its message', () => {
    expect(getAdvertisementVersionLabel(version({ source: 'revised', message: 'Shorter' }), translate)).toBe('Shorter')
  })
})
