import type { Advertisement, AdvertisementPublication } from '~/repositories/resources'
import type { PublicationValidity, ValidityInterval } from '~/types/common'
import type { AdvertisementVersion } from '~/types/components/advertisement/generateModal.types'
import { ADVERTISEMENT_SHARE_OPTION, ADVERTISEMENT_STATE, ADVERTISEMENT_VALIDITY } from '~/types/enums'

export function getAdvertisementValidity(advertisement: Advertisement, today: string): ADVERTISEMENT_VALIDITY | null {
  if (advertisement.state !== ADVERTISEMENT_STATE.ACTIVE) {
    return null
  }

  if (advertisement.validFrom !== null && advertisement.validFrom > today) {
    return ADVERTISEMENT_VALIDITY.SCHEDULED
  }

  if (advertisement.validTo !== null && advertisement.validTo < today) {
    return ADVERTISEMENT_VALIDITY.EXPIRED
  }

  return null
}

export function toShareOption(value: boolean | null): ADVERTISEMENT_SHARE_OPTION {
  if (value === null) {
    return ADVERTISEMENT_SHARE_OPTION.INHERIT
  }

  return value ? ADVERTISEMENT_SHARE_OPTION.YES : ADVERTISEMENT_SHARE_OPTION.NO
}

export function fromShareOption(option: ADVERTISEMENT_SHARE_OPTION): boolean | null {
  const map: { [key in ADVERTISEMENT_SHARE_OPTION]: boolean | null } = {
    [ADVERTISEMENT_SHARE_OPTION.INHERIT]: null,
    [ADVERTISEMENT_SHARE_OPTION.YES]: true,
    [ADVERTISEMENT_SHARE_OPTION.NO]: false,
  }

  return map[option]
}

export function getPublicationValidity(advertisement: ValidityInterval, publication: ValidityInterval): PublicationValidity {
  const isFromLimited = advertisement.validFrom !== null && publication.validFrom !== null && advertisement.validFrom > publication.validFrom
  const isToLimited = advertisement.validTo !== null && publication.validTo !== null && advertisement.validTo < publication.validTo

  return {
    validFrom: isFromLimited || publication.validFrom === null ? advertisement.validFrom : publication.validFrom,
    validTo: isToLimited || publication.validTo === null ? advertisement.validTo : publication.validTo,
    isLimitedByAdvertisement: isFromLimited || isToLimited,
  }
}

export function normalizeChannelName(channel: string | null): string {
  return (channel ?? '').trim().toLowerCase()
}

export function getChannelsUsedMoreThanOnce(channels: (string | null)[]): string[] {
  const names = channels.map(normalizeChannelName).filter(name => name !== '')

  return [...new Set(names.filter((name, index) => names.indexOf(name) !== index))]
}

export function getPublicationName(publication: Pick<AdvertisementPublication, 'channel' | 'label'>): string {
  return publication.label ? `${publication.channel.name} · ${publication.label}` : publication.channel.name
}

export function getValidityRangeLabel(
  validity: ValidityInterval,
  translate: (key: string, named: Record<string, string>) => string,
  formatDate: (date: string) => string,
): string {
  const { validFrom, validTo } = validity

  if (validFrom !== null && validTo !== null) {
    return translate('model.advertisement.validityRange.range', { from: formatDate(validFrom), to: formatDate(validTo) })
  }

  if (validFrom !== null) {
    return translate('model.advertisement.validityRange.from', { from: formatDate(validFrom) })
  }

  if (validTo !== null) {
    return translate('model.advertisement.validityRange.to', { to: formatDate(validTo) })
  }

  return translate('model.advertisement.validityRange.unlimited', {})
}

export function getAdvertisementVersionLabel(version: AdvertisementVersion, translate: (key: string) => string): string {
  if (version.source === 'current') {
    return translate('modal.advertisement.generate.currentVersion')
  }

  if (version.source === 'revised' || version.tone === null || version.length === null) {
    return version.message ?? ''
  }

  return [
    translate(`model.advertisement.tones.${version.tone}`),
    translate(`model.advertisement.lengths.${version.length}`),
    version.message,
  ].filter(Boolean).join(', ')
}
