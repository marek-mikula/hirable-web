import { Repository } from '~/repositories/Repository'
import type { ResendEmailData } from '~/repositories/verification/inputs'
import type { ResendEmailResponse, VerifyEmailResponse } from '~/repositories/verification/responses'
import type { VerificationRepositoryInterface } from '~/repositories/verification/VerificationRepositoryInterface'

export class VerificationRepository extends Repository implements VerificationRepositoryInterface {
  public async verifyEmail(token: string) {
    return this.client.post<'json', VerifyEmailResponse>('/api/verification/verify-email', {
      query: {
        token,
      },
    })
  }

  public async resendEmail(data: ResendEmailData) {
    return this.client.post<'json', ResendEmailResponse>('/api/verification/resend-email', { data })
  }
}
