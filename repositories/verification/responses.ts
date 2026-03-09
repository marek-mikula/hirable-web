import type { JsonResponse } from '~/types/request'
import type { RESPONSE_CODE } from '~/types/enums'

export type VerifyEmailResponse = JsonResponse<RESPONSE_CODE.SUCCESS>

export type ResendEmailResponse = JsonResponse<RESPONSE_CODE.SUCCESS>
