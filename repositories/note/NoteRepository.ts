import { Repository } from '~/repositories/Repository'
import type { DeleteResponse, IndexResponse, StoreResponse, UpdateResponse } from '~/repositories/note/responses'
import type { StoreData, UpdateData } from '~/repositories/note/inputs'
import type { NoteRepositoryInterface } from '~/repositories/note/NoteRepositoryInterface'
import type { NOTABLE_TYPE } from '~/types/enums'
import { getNotableUri } from '~/functions/note'

export class NoteRepository extends Repository implements NoteRepositoryInterface {
  public async index(notableType: NOTABLE_TYPE, notableId: number) {
    return this.client.get<'json', IndexResponse>(`/api${getNotableUri(notableType, notableId)}/notes`)
  }

  public async store(notableType: NOTABLE_TYPE, notableId: number, data: StoreData) {
    return this.client.post<'json', StoreResponse>(`/api${getNotableUri(notableType, notableId)}/notes`, {
      data,
    })
  }

  public async update(notableType: NOTABLE_TYPE, notableId: number, id: number, data: UpdateData) {
    return this.client.patch<'json', UpdateResponse>(`/api${getNotableUri(notableType, notableId)}/notes/${id}`, {
      data,
    })
  }

  public async delete(notableType: NOTABLE_TYPE, notableId: number, id: number) {
    return this.client.delete<'json', DeleteResponse>(`/api${getNotableUri(notableType, notableId)}/notes/${id}`)
  }
}
