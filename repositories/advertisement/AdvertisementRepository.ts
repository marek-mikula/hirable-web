import { Repository } from '~/repositories/Repository'
import type { GridQueryString } from '~/types/components/dataGrid/table.types'
import type { AdvertisementRepositoryInterface } from '~/repositories/advertisement/AdvertisementRepositoryInterface'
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

export class AdvertisementRepository extends Repository implements AdvertisementRepositoryInterface {
  public async overview(gridQuery: GridQueryString) {
    return this.client.get<'json', IndexResponse>('/api/advertisements', { query: gridQuery })
  }

  public async index(positionId: number, gridQuery: GridQueryString) {
    return this.client.get<'json', IndexResponse>(`/api/positions/${positionId}/advertisements`, { query: gridQuery })
  }

  public async show(positionId: number, id: number) {
    return this.client.get<'json', ShowResponse>(`/api/positions/${positionId}/advertisements/${id}`)
  }

  public async store(positionId: number, data: FormData) {
    return this.client.post<'json', StoreResponse>(`/api/positions/${positionId}/advertisements`, { data })
  }

  public async update(positionId: number, id: number, data: FormData) {
    return this.client.patch<'json', UpdateResponse>(`/api/positions/${positionId}/advertisements/${id}`, { data })
  }

  public async delete(positionId: number, id: number) {
    return this.client.delete<'json', DeleteResponse>(`/api/positions/${positionId}/advertisements/${id}`)
  }

  public async publish(positionId: number, id: number) {
    return this.client.patch<'json', PublishResponse>(`/api/positions/${positionId}/advertisements/${id}/publish`)
  }

  public async pause(positionId: number, id: number) {
    return this.client.patch<'json', PauseResponse>(`/api/positions/${positionId}/advertisements/${id}/pause`)
  }

  public async generate(positionId: number, data: GenerateData) {
    return this.client.post<'json', GenerateResponse>(`/api/positions/${positionId}/advertisements/generate`, { data })
  }

  public async versions(positionId: number, id: number) {
    return this.client.get<'json', VersionsResponse>(`/api/positions/${positionId}/advertisements/${id}/versions`)
  }

  public async storeVersion(positionId: number, id: number, data: StoreVersionData) {
    return this.client.post<'json', StoreVersionResponse>(`/api/positions/${positionId}/advertisements/${id}/versions`, { data })
  }
}
