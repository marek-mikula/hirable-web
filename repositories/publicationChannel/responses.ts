import type { JsonResponse } from '~/types/request'
import type { RESPONSE_CODE } from '~/types/enums'
import type { PaginatedResource, PublicationChannel, PublicationChannelList } from '~/repositories/resources'

export type IndexResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  publicationChannels: PaginatedResource<PublicationChannelList>
}>

export type SuggestResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  values: string[]
}>

export type StoreResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  publicationChannel: PublicationChannel
}>

export type UpdateResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  publicationChannel: PublicationChannel
}>

export type DeleteResponse = JsonResponse<RESPONSE_CODE.SUCCESS>
