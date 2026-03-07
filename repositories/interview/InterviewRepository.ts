import { Repository } from '~/repositories/Repository'
import type { InterviewRepositoryInterface } from '~/repositories/interview/InterviewRepositoryInterface'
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

export class InterviewRepository extends Repository implements InterviewRepositoryInterface {
  public async index(positionId: number, positionCandidateId: number) {
    return this.client.get<'json', IndexResponse>(this.uri(positionId, positionCandidateId))
  }

  public async store(positionId: number, positionCandidateId: number, data: StoreData) {
    return this.client.post<'json', ShowResponse>(this.uri(positionId, positionCandidateId), { data })
  }

  public async show(positionId: number, positionCandidateId: number, id: number) {
    return this.client.get<'json', ShowResponse>(this.uri(positionId, positionCandidateId, `/${id}`))
  }

  public async update(positionId: number, positionCandidateId: number, id: number, data: UpdateData) {
    return this.client.patch<'json', ShowResponse>(this.uri(positionId, positionCandidateId, `/${id}`), { data })
  }

  public async delete(positionId: number, positionCandidateId: number, id: number) {
    return this.client.delete<'json', DeleteResponse>(this.uri(positionId, positionCandidateId, `/${id}`))
  }

  public async bases(positionId: number, positionCandidateId: number) {
    return this.client.get<'json', BasesResponse>(this.uri(positionId, positionCandidateId, '/bases'))
  }

  public async versions(positionId: number, positionCandidateId: number, id: number) {
    return this.client.get<'json', VersionsResponse>(this.uri(positionId, positionCandidateId, `/${id}/versions`))
  }

  public async storeVersion(positionId: number, positionCandidateId: number, id: number, data: StoreVersionData) {
    return this.client.post<'json', StoreVersionResponse>(this.uri(positionId, positionCandidateId, `/${id}/versions`), { data })
  }

  public async scorecard(positionId: number, positionCandidateId: number, id: number) {
    return this.client.get<'json', ScorecardResponse>(this.uri(positionId, positionCandidateId, `/${id}/scorecard`))
  }

  public async updateScorecard(positionId: number, positionCandidateId: number, id: number, data: UpdateScorecardData) {
    return this.client.patch<'json', UpdateScorecardResponse>(this.uri(positionId, positionCandidateId, `/${id}/scorecard`), { data })
  }

  private uri(positionId: number, positionCandidateId: number, path: string = ''): string {
    return `/api/positions/${positionId}/candidates/${positionCandidateId}/interviews${path}`
  }
}
