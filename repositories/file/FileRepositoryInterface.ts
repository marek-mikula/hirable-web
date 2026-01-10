import type { JsonResponse, Response } from '~/types/request'
import type { DeleteResponse } from '~/repositories/file/responses'

export interface FileRepositoryInterface {
  show(id: number): Promise<Response<'blob', JsonResponse>>
  download(id: number): Promise<Response<'blob', JsonResponse>>
  delete(id: number): Promise<Response<'json', DeleteResponse>>
}
