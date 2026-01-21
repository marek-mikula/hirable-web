import type { Response } from '~/types/request'
import type { DeleteResponse, IndexResponse, StoreResponse, UpdateResponse } from '~/repositories/note/responses'
import type { StoreData, UpdateData } from '~/repositories/note/inputs'
import type { NOTABLE_TYPE } from '~/types/enums'

export interface NoteRepositoryInterface {
  index(notableType: NOTABLE_TYPE, notableId: number): Promise<Response<'json', IndexResponse>>
  store(notableType: NOTABLE_TYPE, notableId: number, data: StoreData): Promise<Response<'json', StoreResponse>>
  update(notableType: NOTABLE_TYPE, notableId: number, id: number, data: UpdateData): Promise<Response<'json', UpdateResponse>>
  delete(notableType: NOTABLE_TYPE, notableId: number, id: number): Promise<Response<'json', DeleteResponse>>
}
