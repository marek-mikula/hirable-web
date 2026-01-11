import { describe, expect, it } from 'vitest'
import { formatNumberToK, getEnumValues, isEnumValue } from '~/functions/common'
import { LANGUAGE, ORDER } from '~/types/enums'

describe('formatNumberToK', () => {
  it('keeps numbers below thousand', () => {
    expect(formatNumberToK(999)).toBe('999')
  })

  it('formats thousands with K suffix', () => {
    expect(formatNumberToK(1000)).toBe('1K')
    expect(formatNumberToK(1500)).toBe('1.5K')
  })
})

describe('getEnumValues', () => {
  it('returns values of a string enum', () => {
    expect(getEnumValues(ORDER)).toEqual(['asc', 'desc'])
  })
})

describe('isEnumValue', () => {
  it('accepts values of the enum', () => {
    expect(isEnumValue(LANGUAGE, 'cs')).toBe(true)
  })

  it('rejects other values', () => {
    expect(isEnumValue(LANGUAGE, 'de')).toBe(false)
    expect(isEnumValue(LANGUAGE, null)).toBe(false)
    expect(isEnumValue(LANGUAGE, 'CS')).toBe(false)
  })
})
