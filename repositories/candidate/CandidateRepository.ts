import { Repository } from '~/repositories/Repository'
import type { CandidateRepositoryInterface } from '~/repositories/candidate/CandidateRepositoryInterface'
import type {
  DuplicateIndexResponse,
  EvaluationIndexResponse,
  IndexResponse,
  MergeResponse,
  PositionIndexResponse,
  ShowResponse,
  StoreResponse,
  UpdateResponse,
} from '~/repositories/candidate/responses'
import type { GridQueryString } from '~/types/components/dataGrid/table.types'
import type { MergeData } from '~/repositories/candidate/inputs'

export class CandidateRepository extends Repository implements CandidateRepositoryInterface {
  public async index(gridQuery: GridQueryString) {
    return this.client.get<'json', IndexResponse>('/api/candidates', { query: gridQuery })
  }

  public async show(id: number) {
    return this.client.get<'json', ShowResponse>(`/api/candidates/${id}`)
  }

  public async update(id: number, data: FormData) {
    return this.client.patch<'json', UpdateResponse>(`/api/candidates/${id}`, { data })
  }

  public async store(data: FormData) {
    return this.client.post<'json', StoreResponse>('/api/candidates', { data })
  }

  public async positionIndex(id: number, gridQuery: GridQueryString) {
    return this.client.get<'json', PositionIndexResponse>(`/api/candidates/${id}/positions`, { query: gridQuery })
  }

  public async evaluationIndex(id: number) {
    return this.client.get<'json', EvaluationIndexResponse>(`/api/candidates/${id}/evaluations`)
  }

  public async duplicateIndex(id: number) {
    return this.client.get<'json', DuplicateIndexResponse>(`/api/candidates/${id}/duplicates`)
  }

  public async merge(id: number, data: MergeData) {
    return this.client.post<'json', MergeResponse>(`/api/candidates/${id}/merge`, { data })
  }
}
