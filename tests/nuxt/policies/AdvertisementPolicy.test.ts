import { mockNuxtImport } from '@nuxt/test-utils/runtime'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { AdvertisementPolicy } from '~/policies/AdvertisementPolicy'
import { ADVERTISEMENT_STATE, POSITION_STATE } from '~/types/enums'
import { advertisementShow, position } from '../components/advertisement/fixtures'

const { canShowPosition, canUpdatePosition } = vi.hoisted(() => ({
  canShowPosition: vi.fn(() => true),
  canUpdatePosition: vi.fn(() => true),
}))

mockNuxtImport('usePolicy', () => () => ({
  position: {
    show: canShowPosition,
    update: canUpdatePosition,
  },
}))

describe('advertisement policy', () => {
  const policy = new AdvertisementPolicy()

  beforeEach(() => {
    canShowPosition.mockReturnValue(true)
    canUpdatePosition.mockReturnValue(true)
  })

  it('allows listing and showing by the position show permission', () => {
    expect(policy.index(position())).toBe(true)
    expect(policy.show(advertisementShow(), position())).toBe(true)

    canShowPosition.mockReturnValue(false)

    expect(policy.index(position())).toBe(false)
    expect(policy.show(advertisementShow(), position())).toBe(false)
  })

  it('denies an advertisement of another position', () => {
    const foreignAdvertisement = advertisementShow({ positionId: 99 })

    expect(policy.show(foreignAdvertisement, position())).toBe(false)
    expect(policy.update(foreignAdvertisement, position())).toBe(false)
    expect(policy.delete(foreignAdvertisement, position())).toBe(false)
  })

  it('allows managing advertisements only on an opened position the user can update', () => {
    expect(policy.store(position())).toBe(true)
    expect(policy.update(advertisementShow(), position())).toBe(true)
    expect(policy.delete(advertisementShow(), position())).toBe(true)

    expect(policy.store(position({ state: POSITION_STATE.CLOSED }))).toBe(false)
    expect(policy.update(advertisementShow(), position({ state: POSITION_STATE.CLOSED }))).toBe(false)

    canUpdatePosition.mockReturnValue(false)

    expect(policy.store(position())).toBe(false)
    expect(policy.delete(advertisementShow(), position())).toBe(false)
  })

  it('allows publishing a draft or paused advertisement and pausing an active one', () => {
    expect(policy.publish(advertisementShow({ state: ADVERTISEMENT_STATE.DRAFT }), position())).toBe(true)
    expect(policy.publish(advertisementShow({ state: ADVERTISEMENT_STATE.PAUSED }), position())).toBe(true)
    expect(policy.publish(advertisementShow({ state: ADVERTISEMENT_STATE.ACTIVE }), position())).toBe(false)

    expect(policy.pause(advertisementShow({ state: ADVERTISEMENT_STATE.ACTIVE }), position())).toBe(true)
    expect(policy.pause(advertisementShow({ state: ADVERTISEMENT_STATE.DRAFT }), position())).toBe(false)
    expect(policy.pause(advertisementShow({ state: ADVERTISEMENT_STATE.PAUSED }), position())).toBe(false)
  })
})
