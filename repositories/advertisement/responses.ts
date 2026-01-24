import type { JsonResponse } from '~/types/request'
import type { RESPONSE_CODE } from '~/types/enums'
import type { AdvertisementShow } from '~/repositories/resources'

export type IndexResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  advertisements: AdvertisementShow[]
}>

export type ShowResponse = JsonResponse<RESPONSE_CODE.SUCCESS, {
  advertisement: AdvertisementShow
}>

export type StoreResponse = ShowResponse

export type UpdateResponse = ShowResponse

export type PublishResponse = ShowResponse

export type PauseResponse = ShowResponse

export type DeleteResponse = JsonResponse<RESPONSE_CODE.SUCCESS>
