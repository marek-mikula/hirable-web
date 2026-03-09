import type { Response } from '~/types/request'
import type {
  IndexResponse,
  RetryScoreResponse,
  SetStepResponse,
  SetPriorityResponse,
  ShowResponse,
  StoreResponse,
} from '~/repositories/positionCandidate/responses'
import type { StoreData } from '~/repositories/positionCandidate/inputs'
import type { POSITION_CANDIDATE_PRIORITY } from '~/types/enums'

export interface PositionCandidateRepositoryInterface {
  index(positionId: number): Promise<Response<'json', IndexResponse>>
  store(positionId: number, data: StoreData): Promise<Response<'json', StoreResponse>>
  show(positionId: number, id: number): Promise<Response<'json', ShowResponse>>
  setStep(positionId: number, id: number, positionProcessStepId: number): Promise<Response<'json', SetStepResponse>>
  setPriority(positionId: number, id: number, priority: POSITION_CANDIDATE_PRIORITY | null): Promise<Response<'json', SetPriorityResponse>>
  retryScore(positionId: number, id: number): Promise<Response<'json', RetryScoreResponse>>
}
