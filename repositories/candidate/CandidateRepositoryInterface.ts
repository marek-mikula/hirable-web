import type { Response } from '~/types/request'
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

export interface CandidateRepositoryInterface {
  index(gridQuery: GridQueryString): Promise<Response<'json', IndexResponse>>
  show(id: number): Promise<Response<'json', ShowResponse>>
  update(id: number, data: FormData): Promise<Response<'json', UpdateResponse>>
  store(data: FormData): Promise<Response<'json', StoreResponse>>
  positionIndex(id: number, gridQuery: GridQueryString): Promise<Response<'json', PositionIndexResponse>>
  evaluationIndex(id: number): Promise<Response<'json', EvaluationIndexResponse>>
  duplicateIndex(id: number): Promise<Response<'json', DuplicateIndexResponse>>
  merge(id: number, data: MergeData): Promise<Response<'json', MergeResponse>>
}
