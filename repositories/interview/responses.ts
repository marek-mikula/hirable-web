import type { JsonResponse } from '~/types/request'
import type { RESPONSE_CODE } from '~/types/enums'
import type { Interview, InterviewBase, InterviewScorecard, InterviewShow, InterviewVersion } from '~/repositories/resources'

export type IndexResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  interviews: Interview[]
}>

export type ShowResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  interview: InterviewShow
}>

export type DeleteResponse = JsonResponse<RESPONSE_CODE.SUCCESS>

export type BasesResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  interviews: InterviewBase[]
}>

export type VersionsResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  interviewVersions: InterviewVersion[]
}>

export type StoreVersionResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  interviewVersion: InterviewVersion
}>

export type ScorecardResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  interviewScorecard: InterviewScorecard | null
}>

export type UpdateScorecardResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  interviewScorecard: InterviewScorecard
}>
