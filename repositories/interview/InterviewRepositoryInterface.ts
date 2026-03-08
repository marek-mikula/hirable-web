import type { Response } from '~/types/request'
import type {
  BasesResponse,
  DeleteResponse,
  IndexResponse,
  ScorecardResponse,
  ShowResponse,
  StoreVersionResponse,
  UpdateScorecardResponse,
  VersionsResponse,
} from '~/repositories/interview/responses'
import type { StoreData, StoreVersionData, UpdateData, UpdateScorecardData } from '~/repositories/interview/inputs'

export interface InterviewRepositoryInterface {
  index(positionId: number, positionCandidateId: number): Promise<Response<'json', IndexResponse>>
  store(positionId: number, positionCandidateId: number, data: StoreData): Promise<Response<'json', ShowResponse>>
  show(positionId: number, positionCandidateId: number, id: number): Promise<Response<'json', ShowResponse>>
  update(positionId: number, positionCandidateId: number, id: number, data: UpdateData): Promise<Response<'json', ShowResponse>>
  delete(positionId: number, positionCandidateId: number, id: number): Promise<Response<'json', DeleteResponse>>
  bases(positionId: number, positionCandidateId: number): Promise<Response<'json', BasesResponse>>
  versions(positionId: number, positionCandidateId: number, id: number): Promise<Response<'json', VersionsResponse>>
  storeVersion(positionId: number, positionCandidateId: number, id: number, data: StoreVersionData): Promise<Response<'json', StoreVersionResponse>>
  scorecard(positionId: number, positionCandidateId: number, id: number): Promise<Response<'json', ScorecardResponse>>
  updateScorecard(positionId: number, positionCandidateId: number, id: number, data: UpdateScorecardData): Promise<Response<'json', UpdateScorecardResponse>>
}
