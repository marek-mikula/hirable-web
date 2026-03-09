import type { CandidateExperience } from '~/repositories/resources'

export type UpdateKey
  = 'firstname'
    | 'lastname'
    | 'gender'
    | 'language'
    | 'email'
    | 'phone'
    | 'linkedin'
    | 'instagram'
    | 'github'
    | 'portfolio'
    | 'birthDate'
    | 'experience'
    | 'tags'
    | 'cv'
    | 'otherFiles'

export type UpdateData = {
  keys: UpdateKey[]
  firstname: string | null
  lastname: string | null
  gender: string | null
  language: string | null
  email: string | null
  phonePrefix: string | null
  phoneNumber: string | null
  linkedin: string | null
  instagram: string | null
  github: string | null
  portfolio: string | null
  birthDate: string | null
  experience: CandidateExperience[]
  tags: string[]
  cv: File | null
  otherFiles: File[]
}

export type StoreData = {
  cvs: File[]
  positionId: number | null
  channel: string | null
}

export type MergeAttribute
  = 'firstname'
    | 'lastname'
    | 'gender'
    | 'language'
    | 'email'
    | 'phone'
    | 'linkedin'
    | 'instagram'
    | 'github'
    | 'portfolio'
    | 'birthDate'
    | 'experience'

export type MergeData = {
  candidateId: number
  mergedAttributes: MergeAttribute[]
}
