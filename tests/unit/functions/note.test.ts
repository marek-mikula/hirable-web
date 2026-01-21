import { describe, expect, it } from 'vitest'
import { getNotableUri } from '~/functions/note'
import { NOTABLE_TYPE } from '~/types/enums'

describe('getNotableUri', () => {
  it('returns the detail uri of a position', () => {
    expect(getNotableUri(NOTABLE_TYPE.POSITION, 5)).toBe('/positions/5')
  })

  it('returns the detail uri of a candidate', () => {
    expect(getNotableUri(NOTABLE_TYPE.CANDIDATE, 7)).toBe('/candidates/7')
  })
})
