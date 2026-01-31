import type { Advertisement, PositionShow } from '~/repositories/resources'
import { ADVERTISEMENT_STATE, POSITION_STATE, ROLE } from '~/types/enums'

export class AdvertisementPolicy {
  public overview(): boolean {
    const { user } = useAuth()

    return user.value !== null && user.value.companyRole !== ROLE.HIRING_MANAGER
  }

  public index(position: PositionShow): boolean {
    return usePolicy().position.show(position)
  }

  public store(position: PositionShow): boolean {
    if (position.state !== POSITION_STATE.OPENED) {
      return false
    }

    return usePolicy().position.update(position)
  }

  public show(advertisement: Advertisement, position: PositionShow): boolean {
    if (advertisement.positionId !== position.id) {
      return false
    }

    return this.index(position)
  }

  public update(advertisement: Advertisement, position: PositionShow): boolean {
    if (advertisement.positionId !== position.id) {
      return false
    }

    return this.store(position)
  }

  public delete(advertisement: Advertisement, position: PositionShow): boolean {
    return this.update(advertisement, position)
  }

  public publish(advertisement: Advertisement, position: PositionShow): boolean {
    if (![ADVERTISEMENT_STATE.DRAFT, ADVERTISEMENT_STATE.PAUSED].includes(advertisement.state)) {
      return false
    }

    return this.update(advertisement, position)
  }

  public pause(advertisement: Advertisement, position: PositionShow): boolean {
    if (advertisement.state !== ADVERTISEMENT_STATE.ACTIVE) {
      return false
    }

    return this.update(advertisement, position)
  }
}
