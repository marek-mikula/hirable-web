import type { Response } from '~/types/request'
import type { GridQueryString } from '~/types/components/dataGrid/table.types'
import type { GenerateData, StoreVersionData } from '~/repositories/advertisement/inputs'
import type {
  DeleteResponse,
  GenerateResponse,
  IndexResponse,
  PauseResponse,
  PublishResponse,
  ShowResponse,
  StoreVersionResponse,
  StoreResponse,
  UpdateResponse,
  VersionsResponse,
} from '~/repositories/advertisement/responses'

export interface AdvertisementRepositoryInterface {
  overview(gridQuery: GridQueryString): Promise<Response<'json', IndexResponse>>
  index(positionId: number, gridQuery: GridQueryString): Promise<Response<'json', IndexResponse>>
  show(positionId: number, id: number): Promise<Response<'json', ShowResponse>>
  store(positionId: number, data: FormData): Promise<Response<'json', StoreResponse>>
  update(positionId: number, id: number, data: FormData): Promise<Response<'json', UpdateResponse>>
  delete(positionId: number, id: number): Promise<Response<'json', DeleteResponse>>
  publish(positionId: number, id: number): Promise<Response<'json', PublishResponse>>
  pause(positionId: number, id: number): Promise<Response<'json', PauseResponse>>
  generate(positionId: number, data: GenerateData): Promise<Response<'json', GenerateResponse>>
  versions(positionId: number, id: number): Promise<Response<'json', VersionsResponse>>
  storeVersion(positionId: number, id: number, data: StoreVersionData): Promise<Response<'json', StoreVersionResponse>>
}
