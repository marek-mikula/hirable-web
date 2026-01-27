import type { Response } from '~/types/request'
import type { StoreData, UpdateData } from '~/repositories/publicationChannel/inputs'
import type { DeleteResponse, IndexResponse, StoreResponse, SuggestResponse, UpdateResponse } from '~/repositories/publicationChannel/responses'
import type { GridQueryString } from '~/types/components/dataGrid/table.types'

export interface PublicationChannelRepositoryInterface {
  index(gridQuery: GridQueryString): Promise<Response<'json', IndexResponse>>
  store(data: StoreData): Promise<Response<'json', StoreResponse>>
  suggest(query: string | null): Promise<Response<'json', SuggestResponse>>
  update(id: number, data: UpdateData): Promise<Response<'json', UpdateResponse>>
  delete(id: number): Promise<Response<'json', DeleteResponse>>
}
