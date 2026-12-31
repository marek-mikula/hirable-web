import {
  ArrowsRightLeftIcon,
  BanknotesIcon,
  BriefcaseIcon,
  BuildingOfficeIcon,
  ChatBubbleLeftRightIcon,
  ClipboardDocumentCheckIcon,
  Cog6ToothIcon,
  DocumentCheckIcon,
  DocumentTextIcon,
  FolderIcon,
  HandRaisedIcon,
  HandThumbUpIcon,
  LanguageIcon,
  LinkIcon,
  PuzzlePieceIcon,
  ShareIcon,
  SparklesIcon,
  StarIcon,
  UsersIcon,
  WrenchScrewdriverIcon,
  XCircleIcon,
} from '@heroicons/vue/24/outline'
import type { AnyComponent } from '~/types/common'
import { ACTION_TYPE, POSITION_CANDIDATE_PRIORITY } from '~/types/enums'

export const candidateSectionIcons = {
  info: DocumentTextIcon,
  links: LinkIcon,
  experience: BriefcaseIcon,
  other: FolderIcon,
}

export const positionSectionIcons = {
  info: DocumentTextIcon,
  offer: BanknotesIcon,
  hardSkills: WrenchScrewdriverIcon,
  softSkills: PuzzlePieceIcon,
  languageSkills: LanguageIcon,
  other: FolderIcon,
  recruitment: ClipboardDocumentCheckIcon,
  roles: UsersIcon,
  approval: HandThumbUpIcon,
  share: ShareIcon,
}

export const positionCandidateActionIcons: Record<ACTION_TYPE, AnyComponent> = {
  [ACTION_TYPE.INTERVIEW]: ChatBubbleLeftRightIcon,
  [ACTION_TYPE.TASK]: DocumentCheckIcon,
  [ACTION_TYPE.ASSESSMENT_CENTER]: BuildingOfficeIcon,
  [ACTION_TYPE.OFFER]: BanknotesIcon,
  [ACTION_TYPE.REJECTION]: XCircleIcon,
  [ACTION_TYPE.CUSTOM]: Cog6ToothIcon,
  [ACTION_TYPE.START_OF_WORK]: BriefcaseIcon,
}

export const positionCandidateOtherActionIcons = {
  share: ShareIcon,
  evaluate: StarIcon,
  requestEvaluation: HandRaisedIcon,
  move: ArrowsRightLeftIcon,
  generateInterview: SparklesIcon,
}

export const positionCandidatePriorityMarks: Record<POSITION_CANDIDATE_PRIORITY, string> = {
  [POSITION_CANDIDATE_PRIORITY.NONE]: '',
  [POSITION_CANDIDATE_PRIORITY.LOW]: '!',
  [POSITION_CANDIDATE_PRIORITY.HIGH]: '!!',
  [POSITION_CANDIDATE_PRIORITY.HIGHEST]: '!!!',
}
