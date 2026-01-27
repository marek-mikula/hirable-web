import { Repository } from '~/repositories/Repository'
import type { StoreData, UpdateData } from '~/repositories/publicationChannel/inputs'
import type { PublicationChannelRepositoryInterface } from '~/repositories/publicationChannel/PublicationChannelRepositoryInterface'
import type { DeleteResponse, IndexResponse, StoreResponse, SuggestResponse, UpdateResponse } from '~/repositories/publicationChannel/responses'
import type { GridQueryString } from '~/types/components/dataGrid/table.types'

export class PublicationChannelRepository extends Repository implements PublicationChannelRepositoryInterface {
  public async index(gridQuery: GridQueryString) {
    return this.client.get<'json', IndexResponse>('/api/publication-channels', { query: gridQuery })
  }

  public async store(data: StoreData) {
    return this.client.post<'json', StoreResponse>('/api/publication-channels', { data })
  }

  public async suggest(query: string | null) {
    return this.client.get<'json', SuggestResponse>('/api/publication-channels/suggest', {
      query: { q: query },
    })
  }

  public async update(id: number, data: UpdateData) {
    return this.client.patch<'json', UpdateResponse>(`/api/publication-channels/${id}`, { data })
  }

  public async delete(id: number) {
    return this.client.delete<'json', DeleteResponse>(`/api/publication-channels/${id}`)
  }
}
