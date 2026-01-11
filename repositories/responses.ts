import type { RESPONSE_CODE } from '~/types/enums'
import type { AuthUser } from '~/repositories/resources'
import type { JsonResponse } from '~/types/request'

export type GuestOnlyResponse = JsonResponse<RESPONSE_CODE.GUEST_ONLY, {
  user: AuthUser
}>

export type InvalidDataResponse = JsonResponse<RESPONSE_CODE.INVALID_CONTENT, {
  // key is field name and value
  // is array of error messages
  errors: Record<string, string[]>
}>
