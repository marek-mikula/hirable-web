export interface GenerateData {
  interviewType: string | null
  duration: number | null
  baseInterviewId: number | null
  message: string | null
}

export interface StoreData extends GenerateData {
  name: string | null
  actionId: number | null
}

export interface UpdateData {
  name: string
  actionId: number | null
  versionId: number | null
}

export interface StoreVersionData extends GenerateData {
  versionId: number | null
}

export interface UpdateScorecardData {
  note: string | null
  answers: {
    key: string
    score: number | null
    note: string | null
  }[]
  submit: boolean
}
