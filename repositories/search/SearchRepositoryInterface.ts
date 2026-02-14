import type { OverviewResponse, ResultsResponse, SearchResponse } from '~/repositories/search/responses'
import type { Response } from '~/types/request'
import type { ROLE, POSITION_ROLE, POSITION_STATE, SEARCH_TAB } from '~/types/enums'

export interface SearchRepositoryInterface {
  companyUsers(q: string | null, ignoreAuth?: boolean, roles?: ROLE[]): Promise<Response<'json', SearchResponse>>
  companyCandidates(q: string | null): Promise<Response<'json', SearchResponse>>
  companyContacts(q: string | null): Promise<Response<'json', SearchResponse>>
  positionUsers(positionId: number, q: string | null, ignoreAuth?: boolean, roles?: POSITION_ROLE[]): Promise<Response<'json', SearchResponse>>
  editablePositions(q: string | null, states?: POSITION_STATE[]): Promise<Response<'json', SearchResponse>>
  overview(q: string): Promise<Response<'json', OverviewResponse>>
  results<T extends SEARCH_TAB>(q: string, tab: T, page: number): Promise<Response<'json', ResultsResponse<T>>>
}
