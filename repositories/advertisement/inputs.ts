export type PublicationData = {
  id?: number
  channel: string | null
  label: string | null
  validFrom: string | null
  validTo: string | null
}

export type StoreData = {
  title: string | null
  content: string | null
  validFrom: string | null
  validTo: string | null
  shareSalary: boolean | null
  shareContact: boolean | null
  image: File | null
  publications: PublicationData[]
}
