import type { ResendEmailData } from '~/repositories/verification/inputs'
import type { ResendEmailResponse, VerifyEmailResponse } from '~/repositories/verification/responses'
import type { Response } from '~/types/request'

export interface VerificationRepositoryInterface {
  verifyEmail(token: string): Promise<Response<'json', VerifyEmailResponse>>
  resendEmail(data: ResendEmailData): Promise<Response<'json', ResendEmailResponse>>
}
