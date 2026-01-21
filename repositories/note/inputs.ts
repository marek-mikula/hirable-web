export interface StoreData {
  content: string | null
  remindAt: string | null
  mentionedUsers: number[]
}

export type UpdateData = StoreData
