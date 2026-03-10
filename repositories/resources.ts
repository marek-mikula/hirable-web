import type {
  ROLE,
  LANGUAGE,
  FILE_TYPE,
  GRID,
  ORDER,
  POSITION_STATE,
  POSITION_APPROVAL_STATE,
  POSITION_ROLE,
  NOTIFICATION_TYPE,
  PROCESS_STEP,
  GENDER,
  ACTION_TYPE,
  OFFER_STATE,
  EVALUATION_STATE,
  POSITION_CANDIDATE_PRIORITY,
  SCORE_CATEGORY,
  REQUIREMENT_IMPORTANCE,
  REQUIREMENT_VERDICT,
  HURDLE_RESULT,
  ADVERTISEMENT_LENGTH,
  ADVERTISEMENT_STATE,
  ADVERTISEMENT_TONE,
  ADVERTISEMENT_VERSION_SOURCE,
  INTERVIEW_VERSION_SOURCE,
  INTERVIEW_SECTION_TYPE,
  INTERVIEW_QUESTION_TYPE,
  INTERVIEW_SCORECARD_STATE,
  SEARCH_TAB,
  CANDIDATE_SOURCE_TYPE,
  DASHBOARD_METRIC,
  DASHBOARD_SUBJECT,
} from '~/types/enums'

export interface PaginationMeta {
  currentPage: number
  from: number
  lastPage: number
  perPage: number
  to: number
  total: number
}

export interface PaginatedResource<R> {
  data: R[]
  meta: PaginationMeta
}

export interface Company {
  id: number
  name: string
  idNumber: string
  email: string
  website: string | null
  aiOutputLanguage: LANGUAGE
  createdAt: string
  updatedAt: string
}

export interface CompanyContact {
  id: number
  language: LANGUAGE
  firstname: string
  lastname: string
  fullName: string
  label: string
  email: string
  note: string | null
  companyName: string | null
}

export interface File {
  id: number
  type: FILE_TYPE
  extension: string
  name: string
  mime: string
  size: number
  data: Record<string, unknown>
}

export interface AuthUser {
  id: number
  companyId: number
  companyRole: ROLE
  companyOwner: boolean
  companyName: string
  language: LANGUAGE
  firstname: string
  lastname: string
  fullName: string
  fullQualifiedName: string
  prefix: string | null
  postfix: string | null
  phone: string | null
  email: string
  isEmailVerified: boolean
}

export interface User {
  id: number
  firstname: string
  lastname: string
  fullName: string
  label: string
  prefix: string | null
  postfix: string | null
  phone: string | null
  email: string
  role: ROLE
  createdAt: string
  updatedAt: string
}

export interface UserContact {
  fullName: string
  phone: string | null
  email: string
}

export interface Candidate {
  id: number
  companyId: number
  language: LANGUAGE
  gender: GENDER | null
  firstname: string
  lastname: string
  fullName: string
  email: string
  phonePrefix: string
  phoneNumber: string
  phone: string
  linkedin: string | null
  linkedinUsername: string | null
  instagram: string | null
  github: string | null
  portfolio: string | null
  birthDate: string | null
  experience: CandidateExperience[]
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface CandidateExperience {
  position: string
  employer: string | null
  from: string | null
  to: string | null
  description: string | null
}

export interface CandidateShow extends Candidate {
  cvs: File[]
  otherFiles: File[]
  positionCandidatesCount: number
  evaluationsCount: number
  sources: CandidateSource[]
}

export interface CandidateList extends Candidate {
  firstSource: CandidateSource | null
  lastSource: CandidateSource | null
}

export interface CandidateSource {
  id: number
  type: CANDIDATE_SOURCE_TYPE
  channelId: number | null
  advertisementPublicationId: number | null
  positionId: number | null
  applicationId: number | null
  userId: number | null
  createdAt: string
  channel: PublicationChannel | null
  position: Position | null
  user: UserContact | null
}

export interface SearchResult {
  value: string | number
  label: string
}

export interface GridColumn {
  key: string
  label: string
  enabled: boolean
  width: number | null
  minWidth: number | null
  maxWidth: number | null
  allowToggle: boolean
  allowSort: boolean
}

export interface GridAction {
  key: string
  label: string
  needsRefresh: boolean
}

export interface GridQuery {
  page: number | null
  searchQuery: string | null
  sort: Record<string, ORDER>
}

export interface Grid {
  identifier: GRID
  keyAttribute: string
  allowSearch: boolean
  allowSettings: boolean
  columns: GridColumn[]
  actions: GridAction[]
  perPage: number
  stickyHeader: boolean
  stickyFooter: boolean
}

export interface TokenInvitation {
  id: number
  email: string
  role: ROLE
  isExpired: boolean
  isUsed: boolean
  link: string
  usedAt: string | null
  validUntil: string
  createdAt: string
}

export interface Classifier {
  value: string
  label: string
}

export interface PositionApprovalBase {
  id: number
  positionId: number
  role: POSITION_ROLE | null
  state: POSITION_APPROVAL_STATE
  round: number
  note: string | null
  decidedAt: string | null
  remindedAt: string | null
  model: User | CompanyContact | null
  createdAt: string
  updatedAt: string
}

export interface PositionApprovalApprover extends PositionApprovalBase {
  role: POSITION_ROLE.APPROVER
  model: User
}

export interface PositionApprovalExternalApprover extends PositionApprovalBase {
  role: POSITION_ROLE.EXTERNAL_APPROVER
  model: CompanyContact
}

export interface PositionApprovalDeleted extends PositionApprovalBase {
  role: null
  model: null
}

export type PositionApproval
  = PositionApprovalApprover
    | PositionApprovalExternalApprover
    | PositionApprovalDeleted

export interface PositionSalary {
  from: number
  to: number | null
  type: Classifier
  frequency: Classifier
  currency: Classifier
  var: string | null
}

export interface Position {
  id: number
  ownerId: number
  companyId: number
  name: string
  externName: string
  state: POSITION_STATE
  openedAt: string | null
  closedAt: string | null
  cancelReason: string | null
  approveUntil: string | null
  approveMessage: string | null
  approveRound: number | null
  department: string | null
  field: Classifier | null
  workloads: Classifier[]
  employmentRelationships: Classifier[]
  employmentForms: Classifier[]
  jobSeatsNum: number
  description: string
  address: string | null
  salary: PositionSalary
  benefits: Classifier[]
  minEducationLevel: Classifier | null
  educationField: string | null
  seniority: Classifier[]
  experience: number | null
  hardSkills: string | null
  organisationSkills: number
  teamSkills: number
  timeManagement: number
  communicationSkills: number
  leadership: number
  languageRequirements: { language: Classifier, level: Classifier }[]
  note: string | null
  shareSalary: boolean
  shareContact: boolean
  tags: string[]
  commonLink: string | null
  createdAt: string
  updatedAt: string
}

export interface PositionRequirement {
  id: number
  text: string
  category: SCORE_CATEGORY
  mandatory: boolean
  importance: REQUIREMENT_IMPORTANCE
}

export interface PositionStatistics {
  summary: {
    candidatesCount: number
    activeCandidatesCount: number
    placedCandidatesCount: number
    rejectedCandidatesCount: number
    jobSeatsNum: number
    offersCount: number
    acceptedOffersCount: number
    rejectedOffersCount: number
    offerAcceptanceRate: number | null
    timeToHireDays: number | null
    timeToFillDays: number | null
    openDays: number | null
  }
  funnel: {
    step: PROCESS_STEP
    count: number
    conversionRate: number | null
  }[]
  sources: {
    type: CANDIDATE_SOURCE_TYPE | null
    channelName: string | null
    candidatesCount: number
    interviewCount: number
    placementCount: number
  }[]
  evaluations: {
    requestedCount: number
    filledCount: number
    waitingCount: number
    overdueCount: number
    averageStars: number | null
  }
}

export interface PositionShow extends Position {
  requirements: PositionRequirement[]
  files: File[]
  hiringManagers: User[]
  recruiters: User[]
  approvers: User[]
  externalApprovers: CompanyContact[]
  approvals: PositionApproval[]
  owner: User
  positionCandidatesCount: number
  advertisementsCount: number
}

export interface PositionList extends Position {
  approvals: PositionApproval[]
}

export interface GeneratedPosition {
  name?: string
  field?: Classifier
  workloads?: Classifier[]
  employmentRelationships?: Classifier[]
  employmentForms?: Classifier[]
  jobSeatsNum?: number
  description?: string
  salaryFrom?: number
  salaryTo?: number
  salaryType?: Classifier
  salaryFrequency?: Classifier
  salaryCurrency?: Classifier
  salaryVar?: string
  benefits?: Classifier[]
  minEducationLevel?: Classifier
  educationField?: string
  seniority?: Classifier[]
  experience?: number
  hardSkills?: string
  organisationSkills?: number
  teamSkills?: number
  timeManagement?: number
  communicationSkills?: number
  leadership?: number
  languageRequirements?: { language: Classifier, level: Classifier }[]
  tags?: string[]
}

export interface PositionApply {
  name: string
  workloads: Classifier[]
  employmentRelationships: Classifier[]
  employmentForms: Classifier[]
  address: string | null
  benefits: Classifier[]
  salary: PositionSalary | null
  contact: UserContact | null
  companyName: string
  companyWebsite: string | null
  createdAt: string
  updatedAt: string
}

export interface PositionCandidateVerdict {
  requirement: PositionRequirement
  verdict: REQUIREMENT_VERDICT
  evidence: string | null
  comment: string
}

export interface PositionCandidateScore {
  summary: string
  categories: {
    category: SCORE_CATEGORY
    score: number
  }[]
  verdicts: PositionCandidateVerdict[]
}

export interface PositionCandidate {
  id: number
  positionId: number
  totalScore: number | null
  scoreCoverage: number | null
  hurdleResult: HURDLE_RESULT | null
  isScoreCalculated: boolean
  scoreFailedAt: string | null
  score: PositionCandidateScore | null
  idleDays: number
  priority: POSITION_CANDIDATE_PRIORITY
  createdAt: string
  updatedAt: string
  sharesCount: number
  interviewsCount: number
  hasUnsubmittedScorecard: boolean
  step: PositionProcessStep
  candidate: Candidate
  actions: PositionCandidateAction[]
  evaluations: PositionCandidateEvaluation[]
  sources: CandidateSource[]
}

export interface PositionCandidateList {
  id: number
  positionId: number
  candidateId: number
  totalScore: number | null
  scoreCoverage: number | null
  hurdleResult: HURDLE_RESULT | null
  isScoreCalculated: boolean
  scoreFailedAt: string | null
  priority: POSITION_CANDIDATE_PRIORITY
  createdAt: string
  updatedAt: string
  candidate: Candidate
  position: Position
  step: PositionProcessStep
}

export interface PositionProcessStep {
  id: number
  positionId: number
  step: PROCESS_STEP | string
  label: string | null
  order: number
  isCustom: boolean
  isFixed: boolean
  isRepeatable: boolean
  triggersAction: ACTION_TYPE | null
}

export interface ProcessStep {
  id: number
  step: PROCESS_STEP | string
  isRepeatable: boolean
  isCustom: boolean
  triggersAction: ACTION_TYPE | null
}

export interface Notification {
  id: number
  type: NOTIFICATION_TYPE
  data: Record<string, string | number>
  readAt: string | null
  createdAt: string
}

export interface AdvertisementApply {
  title: string
  content: string
  imageUrl: string | null
}

export interface TokenInfo {
  position: PositionApply
  advertisement: AdvertisementApply | null
}

export interface Application {
  uuid: string
}

export interface PositionCandidateAction {
  id: number
  positionProcessStepId: number
  positionCandidateId: number
  userId: number
  type: ACTION_TYPE
  date: string | null
  timeStart: string | null
  timeEnd: string | null
  place: string | null
  evaluation: string | null
  name: string | null
  interviewForm: Classifier | null
  interviewType: Classifier | null
  rejectedByCandidate: boolean | null
  rejectionReason: Classifier | null
  refusalReason: Classifier | null
  taskType: Classifier | null
  offerState: OFFER_STATE | null
  offerJobTitle: string | null
  offerCompany: string | null
  offerEmploymentForms: Classifier[] | null
  offerPlace: string | null
  offerSalary: number | null
  offerSalaryCurrency: Classifier | null
  offerSalaryFrequency: Classifier | null
  offerWorkload: Classifier | null
  offerEmploymentRelationship: Classifier | null
  offerStartDate: string | null
  offerEmploymentDuration: Classifier | null
  offerCertainPeriodTo: string | null
  offerTrialPeriod: number | null
  realStartDate: string | null
  note: string | null
  createdAt: string
  updatedAt: string
}

export interface PositionCandidateShare {
  id: number
  positionCandidateId: number
  createdAt: string
  updatedAt: string
  creator: User
  user: User
}

export interface PositionCandidateEvaluation {
  id: number
  creatorId: number
  positionCandidateId: number
  userId: number
  state: EVALUATION_STATE
  evaluation: string | null
  stars: number | null
  fillUntil: string | null
  createdAt: string
  updatedAt: string
}

export interface PositionCandidateEvaluationShow extends PositionCandidateEvaluation {
  creator: User
  user: User
}

export interface PositionCandidateEvaluationList extends PositionCandidateEvaluationShow {
  positionId: number
  position: PositionBrief
}

export interface Note {
  id: number
  userId: number
  notableId: number
  content: string
  remindAt: string | null
  remindedAt: string | null
  createdAt: string
  updatedAt: string
}

export interface NoteShow extends Note {
  user: User
  mentionedUsers: User[]
}

export interface GeneratedAdvertisement {
  title: string | null
  content: string
}

export interface AdvertisementVersion extends GeneratedAdvertisement {
  id: number
  source: ADVERTISEMENT_VERSION_SOURCE
  tone: ADVERTISEMENT_TONE | null
  length: ADVERTISEMENT_LENGTH | null
  message: string | null
  user: User | null
  createdAt: string
}

export interface InterviewAnchors {
  low: string
  mid: string
  high: string
}

export interface InterviewQuestion {
  key: string
  text: string
  type: INTERVIEW_QUESTION_TYPE
  competencyKey: string | null
  purpose: string
  probes: string[]
  anchors: InterviewAnchors | null
}

export interface InterviewSection {
  type: INTERVIEW_SECTION_TYPE
  title: string
  minutes: number
  guidance: string
  questions: InterviewQuestion[]
}

export interface InterviewCompetency {
  key: string
  name: string
  description: string
  requirementIds: number[]
  importance: REQUIREMENT_IMPORTANCE
}

export interface InterviewStructure {
  goal: string
  competencies: InterviewCompetency[]
  sections: InterviewSection[]
}

export interface InterviewVersion {
  id: number
  source: INTERVIEW_VERSION_SOURCE
  interviewType: Classifier
  duration: number
  message: string | null
  structure: InterviewStructure
  coreHash: string
  baseInterview: { id: number, name: string } | null
  user: User | null
  createdAt: string
}

export interface InterviewAnswer {
  key: string
  score: number | null
  note: string | null
}

export interface InterviewScorecard {
  id: number
  versionId: number
  note: string | null
  isSubmitted: boolean
  submittedAt: string | null
  answers: InterviewAnswer[]
  user: User
  updatedAt: string
}

export interface InterviewResult {
  total: number | null
  coverage: number
  scorecards: number
  competencies: { key: string, score: number | null }[]
  questions: { key: string, score: number | null, isDiscrepant: boolean }[]
}

export interface Interview {
  id: number
  name: string
  interviewType: Classifier
  duration: number
  actionId: number | null
  isLocked: boolean
  currentVersionId: number | null
  coreHash: string | null
  scorecardsCount: number
  submittedScorecardsCount: number
  myScorecardState: INTERVIEW_SCORECARD_STATE
  user: User | null
  createdAt: string
}

export interface InterviewShow extends Interview {
  currentVersion: InterviewVersion | null
  sameCoreCount: number
  result: InterviewResult | null
  scorecards: InterviewScorecard[] | null
}

export interface InterviewBase {
  id: number
  name: string
  interviewType: Classifier
  coreHash: string | null
  user: User | null
  createdAt: string
}

export interface Advertisement {
  id: number
  positionId: number
  state: ADVERTISEMENT_STATE
  title: string
  validFrom: string | null
  validTo: string | null
  shareSalary: boolean | null
  shareContact: boolean | null
  createdAt: string
  updatedAt: string
}

export interface AdvertisementList extends Advertisement {
  position: Position
  user: User | null
  hasImage: boolean
  publications: AdvertisementPublication[]
}

export interface AdvertisementShow extends Advertisement {
  content: string
  user: User | null
  image: File | null
  publications: AdvertisementPublication[]
}

export interface PublicationChannel {
  id: number
  key: string | null
  name: string
  isCustom: boolean
}

export interface PublicationChannelList extends PublicationChannel {
  publicationsCount: number
  createdAt: string
}

export interface AdvertisementPublication {
  id: number
  channel: PublicationChannel
  label: string | null
  validFrom: string | null
  validTo: string | null
  link: string
  isAvailable: boolean
}

export interface SearchMatch {
  field: string
  text: string
}

export interface SearchOverview {
  counts: Partial<Record<SEARCH_TAB, number>>
}

interface SearchHit {
  matches: SearchMatch[]
}

export interface CandidateSearchHit extends Candidate, SearchHit {
  positions: Position[]
}

export interface PositionSearchHit extends Position, SearchHit {
  owner: User
  positionCandidatesCount: number
}

export interface AdvertisementSearchHit extends AdvertisementList, SearchHit {}

export interface UserSearchHit extends User, SearchHit {}

export interface CompanyContactSearchHit extends CompanyContact, SearchHit {}

export interface SearchHits {
  [SEARCH_TAB.CANDIDATES]: CandidateSearchHit
  [SEARCH_TAB.POSITIONS]: PositionSearchHit
  [SEARCH_TAB.ADVERTISEMENTS]: AdvertisementSearchHit
  [SEARCH_TAB.USERS]: UserSearchHit
  [SEARCH_TAB.CONTACTS]: CompanyContactSearchHit
}

export interface PositionBrief {
  id: number
  name: string
  department: string | null
  state: POSITION_STATE
  approveUntil: string | null
  createdAt: string
}

export interface DashboardMetric {
  metric: DASHBOARD_METRIC
  subject: DASHBOARD_SUBJECT
  count: number
}
