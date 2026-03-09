import type { JsonResponse } from '~/types/request'
import type { RESPONSE_CODE } from '~/types/enums'
import type { DashboardMetric, PaginatedResource, PositionBrief, PositionCandidateList } from '~/repositories/resources'

export type MetricIndexResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  metrics: DashboardMetric[]
}>

export type MetricPositionCandidateIndexResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  positionCandidates: PaginatedResource<PositionCandidateList>
}>

export type MetricPositionIndexResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  positions: PaginatedResource<PositionBrief>
}>
