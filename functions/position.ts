import type { RouteLocationRaw } from 'vue-router'
import type {
  AuthUser,
  PositionBrief,
  PositionCandidateList,
  PositionRequirement,
  PositionShow,
  PositionSalary,
} from '~/repositories/resources'
import type { RequirementData } from '~/repositories/position/inputs'
import type { POSITION_APPROVAL_STATE } from '~/types/enums'
import { POSITION_ROLE, POSITION_STATE } from '~/types/enums'
import type { FormButton } from '~/types/components/position/form.types'
import { formatNumberToK } from '~/functions/common'

export function getPositionFormStates(): POSITION_STATE[] {
  return [
    POSITION_STATE.DRAFT,
    POSITION_STATE.APPROVAL_PENDING,
    POSITION_STATE.APPROVAL_APPROVED,
    POSITION_STATE.APPROVAL_REJECTED,
    POSITION_STATE.APPROVAL_CANCELED,
    POSITION_STATE.APPROVAL_EXPIRED,
  ]
}

export function getAfterOpenedStates(): POSITION_STATE[] {
  return [
    POSITION_STATE.OPENED,
    POSITION_STATE.CLOSED,
    POSITION_STATE.CANCELED,
  ]
}

export function getCandidatePositionLink(
  positionCandidate: Pick<PositionCandidateList, 'id' | 'positionId'> & { position: Pick<PositionBrief, 'state'> },
): RouteLocationRaw {
  if (!getAfterOpenedStates().includes(positionCandidate.position.state)) {
    return `/positions/${positionCandidate.positionId}`
  }

  return {
    path: `/positions/${positionCandidate.positionId}/candidates`,
    query: { positionCandidate: positionCandidate.id },
  }
}

export function isApproverInState(user: AuthUser, position: PositionShow, state: POSITION_APPROVAL_STATE): boolean {
  return position.approvals.some((approval) => {
    return approval.state === state
      && approval.role === POSITION_ROLE.APPROVER
      && approval.model.id === user.id
  })
}

export function getFormButtons(position: PositionShow | null, user: AuthUser): FormButton[] {
  if (!position) {
    return ['save', 'open', 'sendForApproval']
  }

  if (position.state === POSITION_STATE.DRAFT) {
    if (position.owner.id === user.id) {
      return ['save', 'open', 'sendForApproval']
    }

    return []
  }

  if (position.state === POSITION_STATE.APPROVAL_PENDING) {
    if (position.owner.id === user.id) {
      return ['cancelApproval']
    }

    return []
  }

  if ([
    POSITION_STATE.APPROVAL_REJECTED,
    POSITION_STATE.APPROVAL_CANCELED,
    POSITION_STATE.APPROVAL_EXPIRED,
  ].includes(position.state)) {
    if (position.owner.id === user.id) {
      return ['save', 'open', 'sendForApproval']
    }

    return []
  }

  if (position.state === POSITION_STATE.APPROVAL_APPROVED) {
    if (position.owner.id === user.id) {
      return ['open']
    }

    return []
  }

  throw new Error(`Cannot get form buttons for state ${position.state}!`)
}

export function formatSalary(salary: PositionSalary): string {
  let result = formatNumberToK(salary.from)

  if (salary.to) {
    result = `${result} - ${formatNumberToK(salary.to)}`
  }

  result = `${result} ${salary.currency.label} / ${salary.frequency.label} (${salary.type.label})`

  if (salary.var) {
    result = `${result} + ${salary.var}`
  }

  return result
}

export function toRequirementsData(requirements: PositionRequirement[]): RequirementData[] {
  return requirements.map(requirement => ({
    id: requirement.id,
    text: requirement.text,
    category: requirement.category,
    mandatory: requirement.mandatory,
    importance: requirement.importance,
  }))
}
