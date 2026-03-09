import type { PositionCandidate, PositionShow } from '~/repositories/resources'
import { POSITION_STATE, ROLE } from '~/types/enums'
import { getAfterOpenedStates } from '~/functions/position'

export class PositionCandidatePolicy {
  public index(position: PositionShow): boolean {
    if (!getAfterOpenedStates().includes(position.state)) {
      return false
    }

    return usePolicy().position.show(position)
  }

  public store(position: PositionShow): boolean {
    if (position.state !== POSITION_STATE.OPENED) {
      return false
    }

    return usePolicy().position.update(position)
  }

  public show(positionCandidate: PositionCandidate, position: PositionShow): boolean {
    if (positionCandidate.positionId !== position.id) {
      return false
    }

    if (!getAfterOpenedStates().includes(position.state)) {
      return false
    }

    return usePolicy().position.show(position)
  }

  public update(positionCandidate: PositionCandidate, position: PositionShow): boolean {
    if (positionCandidate.positionId !== position.id) {
      return false
    }

    if (position.state !== POSITION_STATE.OPENED) {
      return false
    }

    return usePolicy().position.update(position)
  }

  public retryScore(positionCandidate: PositionCandidate, position: PositionShow): boolean {
    if (positionCandidate.scoreFailedAt === null) {
      return false
    }

    return this.update(positionCandidate, position)
  }

  public setPriority(positionCandidate: PositionCandidate, position: PositionShow): boolean {
    const { user } = useAuth()

    if (!user.value) {
      return false
    }

    if (positionCandidate.positionId !== position.id) {
      return false
    }

    if (position.state !== POSITION_STATE.OPENED) {
      return false
    }

    return user.value.companyRole === ROLE.HIRING_MANAGER
  }
}
