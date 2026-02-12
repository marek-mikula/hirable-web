import type { KanbanSettings } from '~/types/components/position/kanban/table.types'

export type KanbanFilterModalData = Pick<KanbanSettings, 'filter' | 'sort' | 'hideEmpty'>

export interface PositionKanbanFilterModalExpose {
  open(data: KanbanFilterModalData): void
  close(): void
}
