import type { JsonResponse } from '~/types/request'
import type { RESPONSE_CODE, SEARCH_TAB } from '~/types/enums'
import type { PaginatedResource, SearchHits, SearchOverview, SearchResult } from '~/repositories/resources'

export type SearchResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  results: SearchResult[]
}>

export type OverviewResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  overview: SearchOverview
}>

export type ResultsResponse<T extends SEARCH_TAB> = JsonResponse<RESPONSE_CODE.SUCCESS, {
  results: PaginatedResource<SearchHits[T]>
}>
