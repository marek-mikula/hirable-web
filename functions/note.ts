import { NOTABLE_TYPE } from '~/types/enums'

export function getNotableUri(notableType: NOTABLE_TYPE, notableId: number): string {
  const prefix = notableType === NOTABLE_TYPE.POSITION ? 'positions' : 'candidates'

  return `/${prefix}/${notableId}`
}
