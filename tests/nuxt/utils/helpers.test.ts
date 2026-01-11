import { describe, expect, it } from 'vitest'
import { formatBytes, initials, searchInString } from '~/utils/helpers'

describe('formatBytes', () => {
  it('formats zero bytes', () => {
    expect(formatBytes(0)).toBe('0 B')
  })

  it('formats bytes into the largest fitting unit', () => {
    expect(formatBytes(1536)).toBe('1.5 KB')
    expect(formatBytes(5 * 1024 * 1024)).toBe('5 MB')
  })

  it('caps values above the largest unit', () => {
    expect(formatBytes(1024 ** 9)).toBe('1024 YB')
  })
})

describe('initials', () => {
  it('returns uppercase initials of the first words', () => {
    expect(initials('john ronald tolkien')).toBe('JR')
    expect(initials('john ronald tolkien', 1)).toBe('J')
  })
})

describe('searchInString', () => {
  it('ignores case and diacritics', () => {
    expect(searchInString('Příliš žluťoučký kůň', 'zlutoucky')).toBe(true)
  })

  it('matches any of the searched words', () => {
    expect(searchInString('Senior developer', 'junior developer')).toBe(true)
    expect(searchInString('Senior developer', 'designer')).toBe(false)
  })
})
