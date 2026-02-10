import type { REQUIREMENT_IMPORTANCE, SCORE_CATEGORY } from '~/types/enums'

export type UpdateKey
  = 'name'
    | 'externName'
    | 'department'
    | 'field'
    | 'jobSeatsNum'
    | 'description'
    | 'address'
    | 'salary'
    | 'salaryType'
    | 'salaryFrequency'
    | 'salaryCurrency'
    | 'salaryVar'
    | 'minEducationLevel'
    | 'educationField'
    | 'seniority'
    | 'experience'
    | 'hardSkills'
    | 'organisationSkills'
    | 'teamSkills'
    | 'timeManagement'
    | 'communicationSkills'
    | 'leadership'
    | 'note'
    | 'workloads'
    | 'employmentRelationships'
    | 'employmentForms'
    | 'benefits'
    | 'files'
    | 'languageRequirements'
    | 'hiringManagers'
    | 'recruiters'
    | 'approvers'
    | 'externalApprovers'
    | 'approveUntil'
    | 'approveMessage'
    | 'requirements'
    | 'shareSalary'
    | 'shareContact'
    | 'tags'

export type Operation = 'save' | 'sendForApproval' | 'open'

export type StoreData = {
  name: string | null
  externName: string | null
  department: string | null
  field: string | null
  workloads: string[]
  employmentRelationships: string[]
  employmentForms: string[]
  jobSeatsNum: number | null
  description: string | null
  address: string | null
  salaryFrom: number | null
  salaryTo: number | null
  salary: number | null
  salaryType: string | null
  salaryFrequency: string | null
  salaryCurrency: string | null
  salaryVar: string | null
  benefits: string[]
  minEducationLevel: string | null
  educationField: string | null
  seniority: string[]
  experience: number | null
  hardSkills: string | null
  organisationSkills: number
  teamSkills: number
  timeManagement: number
  communicationSkills: number
  leadership: number
  note: string | null
  files: File[]
  hiringManagers: number[]
  recruiters: number[]
  approvers: number[]
  externalApprovers: number[]
  approveUntil: string | null
  approveMessage: string | null
  requirements: RequirementData[]
  shareSalary: boolean
  shareContact: boolean
  tags: string[]
}

export type UpdateData = StoreData & {
  keys: UpdateKey[]
}

export type RequirementData = {
  id?: number
  text: string
  category: SCORE_CATEGORY
  mandatory: boolean
  importance: REQUIREMENT_IMPORTANCE
}

export type CancelData = {
  reason: string
}

export type GenerateRequirementsData = {
  name: string | null
  description: string | null
  minEducationLevel: string | null
  educationField: string | null
  seniority: string[]
  experience: number | null
  hardSkills: string | null
  organisationSkills: number
  teamSkills: number
  timeManagement: number
  communicationSkills: number
  leadership: number
  languageRequirements: { language: string, level: string }[]
}
