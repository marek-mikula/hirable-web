export interface StoreData {
  evaluation: string | null
  stars: number | null
}

export type UpdateData = StoreData

export interface RequestData {
  users: number[]
  fillUntil: string | null
}
