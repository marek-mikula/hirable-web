import type { JsonResponse } from '~/types/request'
import type { RESPONSE_CODE } from '~/types/enums'
import type {
  PaginatedResource,
  Candidate,
  CandidateList,
  CandidateShow,
  PositionCandidateEvaluationList,
  PositionCandidateList,
} from '~/repositories/resources'

export type IndexResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  candidates: PaginatedResource<CandidateList>
}>

export type ShowResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  candidate: CandidateShow
}>

export type UpdateResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  candidate: CandidateShow
}>

export type StoreResponse = JsonResponse<RESPONSE_CODE.SUCCESS>

export type PositionIndexResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  positionCandidates: PaginatedResource<PositionCandidateList>
}>

export type DuplicateIndexResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  candidates: Candidate[]
}>

export type MergeResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  candidate: Candidate
}>

export type EvaluationIndexResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  positionCandidateEvaluations: PositionCandidateEvaluationList[]
}>
