export enum LANGUAGE {
  CS = 'cs',
  EN = 'en',
}

export enum GENDER {
  MALE = 'm',
  FEMALE = 'f',
}

export enum ROLE {
  ADMIN = 'admin',
  RECRUITER = 'recruiter',
  HIRING_MANAGER = 'hiringManager',
}

export enum RESPONSE_CODE {
  SUCCESS = 'SUCCESS',
  CREATED = 'CREATED',
  CLIENT_ERROR = 'CLIENT_ERROR',
  TOKEN_MISMATCH = 'TOKEN_MISMATCH',
  EMAIL_VERIFICATION_NEEDED = 'EMAIL_VERIFICATION_NEEDED',
  CONTACT_PENDING_APPROVALS = 'CONTACT_PENDING_APPROVALS',
  UNAUTHORIZED = 'UNAUTHORIZED',
  TOKEN_MISSING = 'TOKEN_MISSING',
  TOKEN_CORRUPTED = 'TOKEN_CORRUPTED',
  TOKEN_INVALID = 'TOKEN_INVALID',
  GUEST_ONLY = 'GUEST_ONLY',
  APPLICATION_ENDED = 'APPLICATION_ENDED',
  STEP_EXISTS = 'STEP_EXISTS',
  NOT_SUFFICIENT_STEP = 'NOT_SUFFICIENT_STEP',
  JOB_SEATS_FILLED = 'JOB_SEATS_FILLED',
  ACTION_EXISTS = 'ACTION_EXISTS',
  UNAUTHENTICATED = 'UNAUTHENTICATED',
  NOT_FOUND = 'NOT_FOUND',
  CANDIDATE_MERGED = 'CANDIDATE_MERGED',
  METHOD_NOT_ALLOWED = 'METHOD_NOT_ALLOWED',
  INVALID_CONTENT = 'INVALID_CONTENT',
  INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
  INVITATION_EXISTS = 'INVITATION_EXISTS',
  INVITATION_USER_EXISTS = 'INVITATION_USER_EXISTS',
  TOO_MANY_ATTEMPTS = 'TOO_MANY_ATTEMPTS',
  REGISTRATION_ALREADY_REQUESTED = 'REGISTRATION_ALREADY_REQUESTED',
  RESET_ALREADY_REQUESTED = 'RESET_ALREADY_REQUESTED',
  VERIFICATION_ALREADY_REQUESTED = 'VERIFICATION_ALREADY_REQUESTED',
  SERVER_ERROR = 'SERVER_ERROR',
  AI_SERVICE_FAILED = 'AI_SERVICE_FAILED',
}

export enum FILE_TYPE {
  POSITION_FILE = 'positionFile',
  POSITION_GENERATE_FROM_FILE = 'positionGenerateFromFile',
  CANDIDATE_CV = 'candidateCV',
  CANDIDATE_OTHER = 'candidateOther',
  ADVERTISEMENT_IMAGE = 'advertisementImage',
}

export enum GRID {
  ADVERTISEMENT = 'advertisement',
  CANDIDATE = 'candidate',
  CANDIDATE_POSITION = 'candidatePosition',
  COMPANY_INVITATION = 'companyInvitation',
  COMPANY_CONTACT = 'companyContact',
  COMPANY_USER = 'companyUser',
  DASHBOARD_POSITION = 'dashboardPosition',
  DASHBOARD_POSITION_CANDIDATE = 'dashboardPositionCandidate',
  POSITION = 'position',
  POSITION_ADVERTISEMENT = 'positionAdvertisement',
  PUBLICATION_CHANNEL = 'publicationChannel',
}

export enum DASHBOARD_METRIC {
  NEW_CANDIDATES = 'newCandidates',
  IDLE_CANDIDATES = 'idleCandidates',
  OVERDUE_EVALUATIONS = 'overdueEvaluations',
  WAITING_OFFERS = 'waitingOffers',
  UPCOMING_ACTIONS = 'upcomingActions',
  CANDIDATES_TO_EVALUATE = 'candidatesToEvaluate',
  UNSUBMITTED_SCORECARDS = 'unsubmittedScorecards',
  POSITIONS_TO_APPROVE = 'positionsToApprove',
}

export enum DASHBOARD_SUBJECT {
  POSITION_CANDIDATE = 'positionCandidate',
  POSITION = 'position',
}

export enum ORDER {
  ASC = 'asc',
  DESC = 'desc',
}

export enum CLASSIFIER_TYPE {
  GENDER = 'gender',
  CURRENCY = 'currency',
  LANGUAGE = 'language',
  LANGUAGE_LEVEL = 'languageLevel',
  BENEFIT = 'benefit',
  WORKLOAD = 'workload',
  EMPLOYMENT_RELATIONSHIP = 'employmentRelationship',
  EMPLOYMENT_FORM = 'employmentForm',
  SENIORITY = 'seniority',
  EDUCATION_LEVEL = 'educationLevel',
  FIELD = 'field',
  PHONE_PREFIX = 'phonePrefix',
  INTERVIEW_TYPE = 'interviewType',
  INTERVIEW_FORM = 'interviewForm',
  TASK_TYPE = 'taskType',
  REFUSAL_REASON = 'refusalReason',
  REJECTION_REASON = 'rejectionReason',
  SALARY_FREQUENCY = 'salaryFrequency',
  SALARY_TYPE = 'salaryType',
  EMPLOYMENT_DURATION = 'employmentDuration',
}

export enum POSITION_STATE {
  DRAFT = 'draft',
  APPROVAL_PENDING = 'approvalPending',
  APPROVAL_APPROVED = 'approvalApproved',
  APPROVAL_REJECTED = 'approvalRejected',
  APPROVAL_CANCELED = 'approvalCanceled',
  APPROVAL_EXPIRED = 'approvalExpired',
  OPENED = 'opened',
  CLOSED = 'closed',
  CANCELED = 'canceled',
}

export enum POSITION_APPROVAL_STATE {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  CANCELED = 'canceled',
  EXPIRED = 'expired',
}

export enum POSITION_ROLE {
  HIRING_MANAGER = 'hiringManager',
  RECRUITER = 'recruiter',
  APPROVER = 'approver',
  EXTERNAL_APPROVER = 'externalApprover',
}

export enum POSITION_DETAIL_TAB {
  DETAIL = 'detail',
  CANDIDATES = 'candidates',
  ADVERTISEMENTS = 'advertisements',
  STATISTICS = 'statistics',
}

export enum POSITION_SECTION {
  INFO = 'info',
  ROLES = 'roles',
  APPROVAL = 'approval',
  OFFER = 'offer',
  HARD_SKILLS = 'hardSkills',
  SOFT_SKILLS = 'softSkills',
  LANGUAGE_SKILLS = 'languageSkills',
  RECRUITMENT = 'recruitment',
  OTHER = 'other',
  SHARE = 'share',
}

export enum NOTIFICATION_TYPE {
  REGISTER_REQUEST = 'register:request',
  REGISTER_REGISTERED = 'register:registered',
  VERIFICATION_VERIFY_EMAIL = 'verification:verifyEmail',
  VERIFICATION_EMAIL_VERIFIED = 'verification:emailVerified',
  PASSWORD_RESET_REQUEST = 'password:resetRequest',
  PASSWORD_CHANGED = 'password:changed',
  INVITATION_SENT = 'invitation:sent',
  INVITATION_ACCEPTED = 'invitation:accepted',
  POSITION_OPENED = 'position:opened',
  POSITION_APPROVAL = 'position:approval',
  POSITION_APPROVAL_REJECTED = 'position:approvalRejected',
  POSITION_APPROVAL_APPROVED = 'position:approvalApproved',
  POSITION_APPROVAL_EXPIRED = 'position:approvalExpired',
  POSITION_APPROVAL_CANCELED = 'position:approvalCanceled',
  POSITION_APPROVAL_REMINDER = 'position:approvalReminder',
  POSITION_ASSIGNED_AS_RECRUITER = 'position:assignedAsRecruiter',
  POSITION_ASSIGNED_AS_HIRING_MANAGER = 'position:assignedAsHiringManager',
  POSITION_REMOVED_AS_RECRUITER = 'position:removedAsRecruiter',
  POSITION_REMOVED_AS_HIRING_MANAGER = 'position:removedAsHiringManager',
  POSITION_NEW_CANDIDATE = 'position:newCandidate',
  POSITION_CLOSED = 'position:closed',
  POSITION_CANCELED = 'position:canceled',
  POSITION_REOPENED = 'position:reopened',
  POSITION_CANDIDATE_SHARED = 'positionCandidate:shared',
  POSITION_CANDIDATE_SHARE_STOPPED = 'positionCandidate:shareStopped',
  POSITION_CANDIDATE_EVALUATION_REQUESTED = 'positionCandidate:evaluationRequested',
  POSITION_CANDIDATE_EVALUATION_CANCELED = 'positionCandidate:evaluationCanceled',
  POSITION_CANDIDATE_EVALUATION_FILLED = 'positionCandidate:evaluationFilled',
  POSITION_CANDIDATE_EVALUATION_REMINDER = 'positionCandidate:evaluationReminder',
  POSITION_CANDIDATE_POSITION_CLOSED = 'positionCandidate:positionClosed',
  POSITION_CANDIDATE_POSITION_CANCELED = 'positionCandidate:positionCanceled',
  APPLICATION_ACCEPTED = 'application:accepted',
  CANDIDATE_CREATION_FAILED = 'candidate:creationFailed',
  CANDIDATE_CREATION_MISSING_ATTRIBUTES = 'candidate:creationMissingAttributes',
  CANDIDATE_CREATION_DUPLICITY = 'candidate:creationDuplicity',
  CANDIDATE_CREATION_ATTACHED = 'candidate:creationAttached',
  CANDIDATE_CREATION_SUCCEEDED = 'candidate:creationSucceeded',
  NOTE_MENTIONED = 'note:mentioned',
  NOTE_REMINDER = 'note:reminder',
}

export enum NOTABLE_TYPE {
  POSITION = 'position',
  CANDIDATE = 'candidate',
}

export enum PROCESS_STEP {
  NEW = 'new',
  SCREENING = 'screening',
  SHORTLIST = 'shortlist',
  OFFER = 'offer',
  PLACEMENT = 'placement',
  REJECTED = 'rejected',
  INTERVIEW = 'interview',
  TASK = 'task',
  ASSESSMENT_CENTER = 'assessmentCenter',
}

export enum CANDIDATE_DETAIL_TAB {
  DETAIL = 'detail',
  POSITIONS = 'positions',
  EVALUATION = 'evaluation',
}

export enum CANDIDATE_SECTION {
  INFO = 'info',
  LINKS = 'links',
  EXPERIENCE = 'experience',
  OTHER = 'other',
}

export enum ACTION_TYPE {
  INTERVIEW = 'interview',
  TASK = 'task',
  ASSESSMENT_CENTER = 'assessmentCenter',
  OFFER = 'offer',
  REJECTION = 'rejection',
  CUSTOM = 'custom',
  START_OF_WORK = 'startOfWork',
}

export enum OFFER_STATE {
  WAITING = 'waiting',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
}

export enum EVALUATION_STATE {
  WAITING = 'waiting',
  FILLED = 'filled',
}

export enum POSITION_CANDIDATE_PRIORITY {
  NONE = 0,
  LOW = 1,
  HIGH = 2,
  HIGHEST = 3,
}

export enum SCORE_CATEGORY {
  HARD_SKILLS = 'hardSkills',
  SOFT_SKILLS = 'softSkills',
  LANGUAGE_SKILLS = 'languageSkills',
  EDUCATION = 'education',
  EXPERIENCE = 'experience',
}

export enum REQUIREMENT_IMPORTANCE {
  LOW = 1,
  MEDIUM = 2,
  HIGH = 3,
}

export enum REQUIREMENT_VERDICT {
  MET = 'met',
  PARTIAL = 'partial',
  NOT_MET = 'notMet',
  NO_EVIDENCE = 'noEvidence',
}

export enum HURDLE_RESULT {
  PASSED = 'passed',
  UNVERIFIED = 'unverified',
  FAILED = 'failed',
}

export enum KANBAN_SORT {
  DEFAULT = 'default',
  SCORE = 'score',
  NAME = 'name',
  CREATED_AT = 'createdAt',
}

export enum SCORE_BAND {
  STRONG = 'strong',
  GOOD = 'good',
  PARTIAL = 'partial',
  WEAK = 'weak',
}

export enum ADVERTISEMENT_STATE {
  DRAFT = 'draft',
  ACTIVE = 'active',
  PAUSED = 'paused',
}

export enum SEARCH_TAB {
  CANDIDATES = 'candidates',
  POSITIONS = 'positions',
  ADVERTISEMENTS = 'advertisements',
  USERS = 'users',
  CONTACTS = 'contacts',
}

export enum ADVERTISEMENT_VALIDITY {
  SCHEDULED = 'scheduled',
  EXPIRED = 'expired',
}

export enum ADVERTISEMENT_SHARE_OPTION {
  INHERIT = 'inherit',
  YES = 'yes',
  NO = 'no',
}

export enum ADVERTISEMENT_TONE {
  FORMAL = 'formal',
  FRIENDLY = 'friendly',
  MOTIVATIONAL = 'motivational',
  ENERGETIC = 'energetic',
  SERIOUS = 'serious',
  BLUNT = 'blunt',
}

export enum ADVERTISEMENT_VERSION_SOURCE {
  GENERATED = 'generated',
  REVISED = 'revised',
}

export enum INTERVIEW_VERSION_SOURCE {
  GENERATED = 'generated',
  REVISED = 'revised',
}

export enum INTERVIEW_SECTION_TYPE {
  OPENING = 'opening',
  ROLE_INFO = 'roleInfo',
  CORE = 'core',
  VERIFICATION = 'verification',
  CANDIDATE_QUESTIONS = 'candidateQuestions',
  CLOSING = 'closing',
}

export enum INTERVIEW_QUESTION_TYPE {
  BEHAVIORAL = 'behavioral',
  SITUATIONAL = 'situational',
  KNOWLEDGE = 'knowledge',
  VERIFICATION = 'verification',
  OPEN = 'open',
}

export enum INTERVIEW_SCORECARD_STATE {
  NONE = 'none',
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
}

export enum ADVERTISEMENT_LENGTH {
  SHORT = 'short',
  STANDARD = 'standard',
  DETAILED = 'detailed',
}

export enum CANDIDATE_SOURCE_TYPE {
  ADVERTISEMENT = 'advertisement',
  POSITION_LINK = 'positionLink',
  MANUAL_IMPORT = 'manualImport',
}
