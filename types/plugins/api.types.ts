import type { AuthRepositoryInterface } from '~/repositories/auth/AuthRepositoryInterface'
import type { RegisterRepositoryInterface } from '~/repositories/register/RegisterRepositoryInterface'
import type { PasswordRepositoryInterface } from '~/repositories/password/PasswordRepositoryInterface'
import type { CompanyRepositoryInterface } from '~/repositories/company/CompanyRepositoryInterface'
import type { CompanyInvitationRepositoryInterface } from '~/repositories/companyInvitation/CompanyInvitationRepositoryInterface'
import type { CompanyUserRepositoryInterface } from '~/repositories/companyUser/CompanyUserRepositoryInterface'
import type { SearchRepositoryInterface } from '~/repositories/search/SearchRepositoryInterface'
import type { GridRepositoryInterface } from '~/repositories/grid/GridRepositoryInterface'
import type { GridSettingRepositoryInterface } from '~/repositories/grid/GridSettingRepositoryInterface'
import type { CandidateRepositoryInterface } from '~/repositories/candidate/CandidateRepositoryInterface'
import type { DashboardRepositoryInterface } from '~/repositories/dashboard/DashboardRepositoryInterface'
import type { ClassifierRepositoryInterface } from '~/repositories/classifier/ClassifierRepositoryInterface'
import type { PositionSuggestRepositoryInterface } from '~/repositories/positionSuggest/PositionSuggestRepositoryInterface'
import type { PositionRepositoryInterface } from '~/repositories/position/PositionRepositoryInterface'
import type { CompanyContactRepositoryInterface } from '~/repositories/companyContact/CompanyContactRepositoryInterface'
import type { PositionApprovalRepositoryInterface } from '~/repositories/positionApproval/PositionApprovalRepositoryInterface'
import type { PositionExternalApprovalRepositoryInterface } from '~/repositories/positionApproval/PositionExternalApprovalRepositoryInterface'
import type { NotificationRepositoryInterface } from '~/repositories/notification/NotificationRepositoryInterface'
import type { UserRepositoryInterface } from '~/repositories/user/UserRepositoryInterface'
import type { FileRepositoryInterface } from '~/repositories/file/FileRepositoryInterface'
import type { ApplicationRepositoryInterface } from '~/repositories/application/ApplicationRepositoryInterface'
import type { ProcessStepRepositoryInterface } from '~/repositories/processStep/ProcessStepRepositoryInterface'
import type { PositionProcessStepRepositoryInterface } from '~/repositories/positionProcessStep/PositionProcessStepRepositoryInterface'
import type { PositionCandidateRepositoryInterface } from '~/repositories/positionCandidate/PositionCandidateRepositoryInterface'
import type { PositionCandidateActionRepositoryInterface } from '~/repositories/positionCandidateAction/PositionCandidateActionRepositoryInterface'
import type { PositionCandidateShareRepositoryInterface } from '~/repositories/positionCandidateShare/PositionCandidateShareRepositoryInterface'
import type { PositionCandidateEvaluationRepositoryInterface } from '~/repositories/positionCandidateEvaluation/PositionCandidateEvaluationRepositoryInterface'
import type { NoteRepositoryInterface } from '~/repositories/note/NoteRepositoryInterface'
import type { AdvertisementRepositoryInterface } from '~/repositories/advertisement/AdvertisementRepositoryInterface'
import type { InterviewRepositoryInterface } from '~/repositories/interview/InterviewRepositoryInterface'
import type { PublicationChannelRepositoryInterface } from '~/repositories/publicationChannel/PublicationChannelRepositoryInterface'
import type { VerificationRepositoryInterface } from '~/repositories/verification/VerificationRepositoryInterface'

export interface ApiInterface {
  application: ApplicationRepositoryInterface
  auth: AuthRepositoryInterface
  register: RegisterRepositoryInterface
  password: PasswordRepositoryInterface
  company: CompanyRepositoryInterface
  companyInvitation: CompanyInvitationRepositoryInterface
  companyContact: CompanyContactRepositoryInterface
  companyUser: CompanyUserRepositoryInterface
  search: SearchRepositoryInterface
  grid: GridRepositoryInterface
  gridSetting: GridSettingRepositoryInterface
  candidate: CandidateRepositoryInterface
  dashboard: DashboardRepositoryInterface
  classifier: ClassifierRepositoryInterface
  position: PositionRepositoryInterface
  positionSuggest: PositionSuggestRepositoryInterface
  positionApproval: PositionApprovalRepositoryInterface
  positionExternalApproval: PositionExternalApprovalRepositoryInterface
  positionProcessStep: PositionProcessStepRepositoryInterface
  positionCandidate: PositionCandidateRepositoryInterface
  positionCandidateAction: PositionCandidateActionRepositoryInterface
  positionCandidateShare: PositionCandidateShareRepositoryInterface
  positionCandidateEvaluation: PositionCandidateEvaluationRepositoryInterface
  note: NoteRepositoryInterface
  advertisement: AdvertisementRepositoryInterface
  interview: InterviewRepositoryInterface
  publicationChannel: PublicationChannelRepositoryInterface
  processStep: ProcessStepRepositoryInterface
  notification: NotificationRepositoryInterface
  user: UserRepositoryInterface
  file: FileRepositoryInterface
  verification: VerificationRepositoryInterface
}
