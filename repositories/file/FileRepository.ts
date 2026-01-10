import { Repository } from '~/repositories/Repository'
import type { FileRepositoryInterface } from '~/repositories/file/FileRepositoryInterface'
import type { DeleteResponse } from '~/repositories/file/responses'
import type { JsonResponse } from '~/types/request'

export class FileRepository extends Repository implements FileRepositoryInterface {
  public async show(id: number) {
    return this.client.get<'blob', JsonResponse>(`/api/files/${id}`)
  }

  public async download(id: number) {
    return this.client.get<'blob', JsonResponse>(`/api/files/${id}/download`)
  }

  public async delete(id: number) {
    return this.client.delete<'json', DeleteResponse>(`/api/files/${id}`)
  }
}
