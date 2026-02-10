import type { PositionShow } from '~/repositories/resources'

export interface PositionDetailCancelModalExpose {
  open(position: PositionShow): void
  close(): void
}
