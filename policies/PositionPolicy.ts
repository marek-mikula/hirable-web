import type { PositionShow } from '~/repositories/resources'
import { POSITION_APPROVAL_STATE, POSITION_STATE, ROLE } from '~/types/enums'
import { getAfterOpenedStates, getPositionFormStates, isApproverInState } from '~/functions/position'

// todo make better policies for each page (position detail, etc.)

export class PositionPolicy {
  public store(): boolean {
    const { user } = useAuth()

    if (!user.value) {
      return false
    }

    return [ROLE.ADMIN, ROLE.RECRUITER].includes(user.value.companyRole)
  }

  public show(position: PositionShow): boolean {
    const { user } = useAuth()

    if (!user.value) {
      return false
    }

    if (user.value.companyId !== position.companyId) {
      return false
    }

    // user is the owner
    if (user.value.id === position.owner.id) {
      return true
    }

    // user is hiring manager or recruiter on position
    // and position has been opened
    if (
      getAfterOpenedStates().includes(position.state)
      && (
        position.hiringManagers.some(hm => hm.id === user.value!.id)
        || position.recruiters.some(hm => hm.id === user.value!.id)
      )
    ) {
      return true
    }

    // user is approver in pending state
    // and position is in approval pending state
    if (
      position.state === POSITION_STATE.APPROVAL_PENDING
      && isApproverInState(user.value, position, POSITION_APPROVAL_STATE.PENDING)
    ) {
      return true
    }

    return false
  }

  public update(position: PositionShow): boolean {
    const { user } = useAuth()

    if (!user.value) {
      return false
    }

    if (user.value.companyId !== position.companyId) {
      return false
    }

    if ([
      POSITION_STATE.APPROVAL_PENDING,
      POSITION_STATE.CLOSED,
      POSITION_STATE.CANCELED,
    ].includes(position.state)) {
      return false
    }

    // when opened, used needs to be the owner
    // or recruiter on position
    if (position.state === POSITION_STATE.OPENED) {
      return position.owner.id === user.value.id || position.recruiters.some(hm => hm.id === user.value!.id)
    }

    return position.owner.id === user.value.id
  }

  public delete(position: PositionShow): boolean {
    const { user } = useAuth()

    if (!user.value) {
      return false
    }

    return user.value.companyId === position.companyId && user.value.id === position.owner.id && ![
      POSITION_STATE.OPENED,
      POSITION_STATE.CLOSED,
      POSITION_STATE.CANCELED,
    ].includes(position.state)
  }

  public duplicate(position: PositionShow): boolean {
    return this.store() && this.show(position)
  }

  public approve(position: PositionShow): boolean {
    const { user } = useAuth()

    if (!user.value) {
      return false
    }

    if (position.state !== POSITION_STATE.APPROVAL_PENDING) {
      return false
    }

    return isApproverInState(user.value, position, POSITION_APPROVAL_STATE.PENDING)
  }

  public showForm(position: PositionShow): boolean {
    const { user } = useAuth()

    if (!user.value) {
      return false
    }

    if (!getPositionFormStates().includes(position.state)) {
      return false
    }

    return position.owner.id === user.value.id
  }

  public showDetail(position: PositionShow): boolean {
    return getAfterOpenedStates().includes(position.state) && this.show(position)
  }

  public close(position: PositionShow): boolean {
    return position.state === POSITION_STATE.OPENED && this.isOwnerOrRecruiter(position)
  }

  public cancel(position: PositionShow): boolean {
    return this.close(position)
  }

  public reopen(position: PositionShow): boolean {
    return [
      POSITION_STATE.CLOSED,
      POSITION_STATE.CANCELED,
    ].includes(position.state) && this.isOwnerOrRecruiter(position)
  }

  public statistics(position: PositionShow): boolean {
    return getAfterOpenedStates().includes(position.state) && this.isOwnerOrRecruiter(position)
  }

  public setProcessStepOrder(position: PositionShow): boolean {
    const { user } = useAuth()

    if (!user.value) {
      return false
    }

    if (user.value.companyId !== position.companyId) {
      return false
    }

    if (position.state !== POSITION_STATE.OPENED) {
      return false
    }

    return position.owner.id === user.value.id || position.recruiters.some(hm => hm.id === user.value!.id)
  }

  private isOwnerOrRecruiter(position: PositionShow): boolean {
    const { user } = useAuth()

    if (!user.value) {
      return false
    }

    if (user.value.companyId !== position.companyId) {
      return false
    }

    return position.owner.id === user.value.id || position.recruiters.some(recruiter => recruiter.id === user.value!.id)
  }
}
