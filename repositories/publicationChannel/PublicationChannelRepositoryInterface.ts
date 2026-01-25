import type { Response } from '~/types/request'
import type { UpdateData } from '~/repositories/publicationChannel/inputs'
import type { DeleteResponse, IndexResponse, SuggestResponse, UpdateResponse } from '~/repositories/publicationChannel/responses'

export interface PublicationChannelRepositoryInterface {
  index(): Promise<Response<'json', IndexResponse>>
  suggest(query: string | null): Promise<Response<'json', SuggestResponse>>
  update(id: number, data: UpdateData): Promise<Response<'json', UpdateResponse>>
  delete(id: number): Promise<Response<'json', DeleteResponse>>
}
