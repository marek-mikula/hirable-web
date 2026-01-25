import { Repository } from '~/repositories/Repository'
import type { UpdateData } from '~/repositories/publicationChannel/inputs'
import type { PublicationChannelRepositoryInterface } from '~/repositories/publicationChannel/PublicationChannelRepositoryInterface'
import type { DeleteResponse, IndexResponse, SuggestResponse, UpdateResponse } from '~/repositories/publicationChannel/responses'

export class PublicationChannelRepository extends Repository implements PublicationChannelRepositoryInterface {
  public async index() {
    return this.client.get<'json', IndexResponse>('/api/publication-channels')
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
