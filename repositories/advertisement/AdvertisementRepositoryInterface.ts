import type { Response } from '~/types/request'
import type {
  DeleteResponse,
  IndexResponse,
  PauseResponse,
  PublishResponse,
  ShowResponse,
  StoreResponse,
  UpdateResponse,
} from '~/repositories/advertisement/responses'

export interface AdvertisementRepositoryInterface {
  index(positionId: number): Promise<Response<'json', IndexResponse>>
  show(positionId: number, id: number): Promise<Response<'json', ShowResponse>>
  store(positionId: number, data: FormData): Promise<Response<'json', StoreResponse>>
  update(positionId: number, id: number, data: FormData): Promise<Response<'json', UpdateResponse>>
  delete(positionId: number, id: number): Promise<Response<'json', DeleteResponse>>
  publish(positionId: number, id: number): Promise<Response<'json', PublishResponse>>
  pause(positionId: number, id: number): Promise<Response<'json', PauseResponse>>
}
