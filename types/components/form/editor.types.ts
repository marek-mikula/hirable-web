import type { AnyComponent } from '~/types/common'

export interface EditorTool {
  key: string
  label: string
  icon: AnyComponent
  isActive: () => boolean
  handler: () => void
}
