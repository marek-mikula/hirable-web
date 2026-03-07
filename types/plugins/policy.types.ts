import type { PositionPolicy } from '~/policies/PositionPolicy'
import type { CandidatePolicy } from '~/policies/CandidatePolicy'
import type { PositionProcessStepPolicy } from '~/policies/PositionProcessStepPolicy'
import type { PositionCandidatePolicy } from '~/policies/PositionCandidatePolicy'
import type { PositionCandidateActionPolicy } from '~/policies/PositionCandidateActionPolicy'
import type { PositionCandidateSharePolicy } from '~/policies/PositionCandidateSharePolicy'
import type { PositionCandidateEvaluationPolicy } from '~/policies/PositionCandidateEvaluationPolicy'
import type { NotePolicy } from '~/policies/NotePolicy'
import type { AdvertisementPolicy } from '~/policies/AdvertisementPolicy'
import type { InterviewPolicy } from '~/policies/InterviewPolicy'
import type { PublicationChannelPolicy } from '~/policies/PublicationChannelPolicy'

export interface PolicyInterface {
  position: PositionPolicy
  positionCandidate: PositionCandidatePolicy
  positionCandidateAction: PositionCandidateActionPolicy
  positionCandidateShare: PositionCandidateSharePolicy
  positionCandidateEvaluation: PositionCandidateEvaluationPolicy
  positionProcessStep: PositionProcessStepPolicy
  candidate: CandidatePolicy
  note: NotePolicy
  advertisement: AdvertisementPolicy
  interview: InterviewPolicy
  publicationChannel: PublicationChannelPolicy
}
