import type { Response } from '~/types/request'
import type {
  DeleteResponse,
  DuplicateResponse,
  IndexResponse,
  ShowResponse,
  StoreResponse,
  UpdateResponse,
  CancelApprovalResponse,
  GenerateFromPromptResponse,
  GenerateFromFileResponse,
  GenerateRequirementsResponse,
} from '~/repositories/position/responses'
import type { GridQueryString } from '~/types/components/dataGrid/table.types'
import type { GenerateRequirementsData } from '~/repositories/position/inputs'

export interface PositionRepositoryInterface {
  index(gridQuery: GridQueryString): Promise<Response<'json', IndexResponse>>
  store(data: FormData): Promise<Response<'json', StoreResponse>>
  update(id: number, data: FormData): Promise<Response<'json', UpdateResponse>>
  show(id: number): Promise<Response<'json', ShowResponse>>
  delete(id: number): Promise<Response<'json', DeleteResponse>>
  duplicate(id: number): Promise<Response<'json', DuplicateResponse>>
  cancelApproval(id: number): Promise<Response<'json', CancelApprovalResponse>>
  generateFromPrompt(prompt: string): Promise<Response<'json', GenerateFromPromptResponse>>
  generateFromFile(file: File): Promise<Response<'json', GenerateFromFileResponse>>
  generateRequirements(data: GenerateRequirementsData): Promise<Response<'json', GenerateRequirementsResponse>>
}
