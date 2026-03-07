import type { Interview, PositionCandidate, PositionShow } from '~/repositories/resources'
import { POSITION_STATE, ROLE } from '~/types/enums'

export class InterviewPolicy {
  public index(positionCandidate: PositionCandidate, position: PositionShow): boolean {
    return usePolicy().positionCandidate.show(positionCandidate, position)
  }

  public store(positionCandidate: PositionCandidate, position: PositionShow): boolean {
    const { user } = useAuth()

    if (!user.value || positionCandidate.positionId !== position.id || position.state !== POSITION_STATE.OPENED) {
      return false
    }

    return user.value.companyRole === ROLE.HIRING_MANAGER || usePolicy().positionCandidate.update(positionCandidate, position)
  }

  public update(interview: Interview, positionCandidate: PositionCandidate, position: PositionShow): boolean {
    const { user } = useAuth()

    if (!user.value || !this.store(positionCandidate, position)) {
      return false
    }

    return usePolicy().positionCandidate.update(positionCandidate, position) || interview.user?.id === user.value.id
  }

  public delete(interview: Interview, positionCandidate: PositionCandidate, position: PositionShow): boolean {
    if (!this.update(interview, positionCandidate, position)) {
      return false
    }

    return !interview.isLocked || usePolicy().positionCandidate.update(positionCandidate, position)
  }

  public score(interview: Interview, positionCandidate: PositionCandidate, position: PositionShow): boolean {
    return interview.currentVersionId !== null && this.store(positionCandidate, position)
  }
}
