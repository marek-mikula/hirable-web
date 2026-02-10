import type { RouteLocationRaw } from 'vue-router'
import type { Advertisement, AdvertisementList, AdvertisementPublication, AdvertisementVersion, GeneratedAdvertisement } from '~/repositories/resources'
import type { VersionData } from '~/repositories/advertisement/inputs'
import type { PublicationValidity, ValidityInterval } from '~/types/common'
import type { GenerateModalVersion } from '~/types/components/advertisement/generateModal.types'
import { ADVERTISEMENT_SHARE_OPTION, ADVERTISEMENT_STATE, ADVERTISEMENT_VALIDITY, ADVERTISEMENT_VERSION_SOURCE } from '~/types/enums'
import { getAfterOpenedStates } from '~/functions/position'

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

export function getAdvertisementVersionLabel(version: GenerateModalVersion, translate: (key: string) => string): string {
  if (version.source === 'current') {
    return translate('modal.advertisement.generate.currentVersion')
  }

  if (version.source === ADVERTISEMENT_VERSION_SOURCE.REVISED || version.tone === null || version.length === null) {
    return version.message ?? ''
  }

  return [
    translate(`model.advertisement.tones.${version.tone}`),
    translate(`model.advertisement.lengths.${version.length}`),
    version.message,
  ].filter(Boolean).join(', ')
}

export function toGenerateModalVersion(version: AdvertisementVersion): GenerateModalVersion {
  return {
    id: version.id,
    source: version.source,
    tone: version.tone,
    length: version.length,
    message: version.message,
    title: version.title,
    content: version.content,
    user: version.user,
  }
}

export function toVersionData(version: GenerateModalVersion): VersionData | null {
  if (version.source === 'current') {
    return null
  }

  return {
    source: version.source,
    tone: version.tone,
    length: version.length,
    message: version.message,
    title: version.title,
    content: version.content,
  }
}

export function isSameAdvertisementText(first: GeneratedAdvertisement, second: GeneratedAdvertisement): boolean {
  return (first.title ?? '') === (second.title ?? '') && first.content === second.content
}

export function getAdvertisementLink(advertisement: AdvertisementList): RouteLocationRaw | undefined {
  if (!getAfterOpenedStates().includes(advertisement.position.state)) {
    return undefined
  }

  return `/positions/${advertisement.positionId}/advertisements/${advertisement.id}`
}
