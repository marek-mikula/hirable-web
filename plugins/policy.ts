import type { PolicyInterface } from '~/types/plugins/policy.types'
import { PositionPolicy } from '~/policies/PositionPolicy'
import { CandidatePolicy } from '~/policies/CandidatePolicy'
import { PositionProcessStepPolicy } from '~/policies/PositionProcessStepPolicy'
import { PositionCandidatePolicy } from '~/policies/PositionCandidatePolicy'
import { PositionCandidateActionPolicy } from '~/policies/PositionCandidateActionPolicy'
import { PositionCandidateSharePolicy } from '~/policies/PositionCandidateSharePolicy'
import { PositionCandidateEvaluationPolicy } from '~/policies/PositionCandidateEvaluationPolicy'
import { NotePolicy } from '~/policies/NotePolicy'
import { AdvertisementPolicy } from '~/policies/AdvertisementPolicy'
import { InterviewPolicy } from '~/policies/InterviewPolicy'
import { PublicationChannelPolicy } from '~/policies/PublicationChannelPolicy'

export default defineNuxtPlugin({
  name: 'policy',
  setup() {
    const policy: PolicyInterface = {
      position: new PositionPolicy(),
      positionCandidate: new PositionCandidatePolicy(),
      positionCandidateAction: new PositionCandidateActionPolicy(),
      positionCandidateShare: new PositionCandidateSharePolicy(),
      positionCandidateEvaluation: new PositionCandidateEvaluationPolicy(),
      positionProcessStep: new PositionProcessStepPolicy(),
      candidate: new CandidatePolicy(),
      note: new NotePolicy(),
      advertisement: new AdvertisementPolicy(),
      interview: new InterviewPolicy(),
      publicationChannel: new PublicationChannelPolicy(),
    }

    return {
      provide: {
        policy,
      },
    }
  },
})
