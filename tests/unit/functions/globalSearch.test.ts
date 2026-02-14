import { describe, expect, it } from 'vitest'
import { getSearchResultLink, highlightSearchWords, isContactQuery, matchesSearchQuery, resolveSearchTab } from '~/functions/globalSearch'
import { SEARCH_TAB } from '~/types/enums'

describe('isContactQuery', () => {
  it('detects emails and phone numbers', () => {
    expect(isContactQuery('jan.novak@example.com')).toBe(true)
    expect(isContactQuery('+420 777 123 456')).toBe(true)
    expect(isContactQuery('777123456')).toBe(true)
  })

  it('rejects other queries', () => {
    expect(isContactQuery('Jan Novák')).toBe(false)
    expect(isContactQuery('12345')).toBe(false)
    expect(isContactQuery('jan@novak')).toBe(false)
  })
})

describe('resolveSearchTab', () => {
  const counts = {
    [SEARCH_TAB.CANDIDATES]: 0,
    [SEARCH_TAB.POSITIONS]: 2,
    [SEARCH_TAB.ADVERTISEMENTS]: 1,
    [SEARCH_TAB.CONTACTS]: 3,
  }

  it('keeps the requested tab with results', () => {
    expect(resolveSearchTab('developer', counts, SEARCH_TAB.ADVERTISEMENTS)).toBe(SEARCH_TAB.ADVERTISEMENTS)
  })

  it('picks the first tab with results when the requested tab has none', () => {
    expect(resolveSearchTab('developer', counts, SEARCH_TAB.CANDIDATES)).toBe(SEARCH_TAB.POSITIONS)
    expect(resolveSearchTab('developer', counts, null)).toBe(SEARCH_TAB.POSITIONS)
  })

  it('prefers person tabs for contact queries', () => {
    expect(resolveSearchTab('jan@example.com', counts, null)).toBe(SEARCH_TAB.CONTACTS)
    expect(resolveSearchTab('jan@example.com', { [SEARCH_TAB.POSITIONS]: 1 }, null)).toBe(SEARCH_TAB.POSITIONS)
  })

  it('returns null without results', () => {
    expect(resolveSearchTab('developer', { [SEARCH_TAB.CANDIDATES]: 0 }, SEARCH_TAB.CANDIDATES)).toBeNull()
  })
})

describe('getSearchResultLink', () => {
  it('links to the detail or list of the result', () => {
    expect(getSearchResultLink(SEARCH_TAB.CANDIDATES, 1)).toBe('/candidates/1')
    expect(getSearchResultLink(SEARCH_TAB.POSITIONS, 2)).toBe('/positions/2')
    expect(getSearchResultLink(SEARCH_TAB.ADVERTISEMENTS, 3, 4)).toBe('/positions/4/advertisements/3')
    expect(getSearchResultLink(SEARCH_TAB.USERS, 5)).toBe('/company/users')
    expect(getSearchResultLink(SEARCH_TAB.CONTACTS, 6)).toBe('/company/contacts')
  })
})

describe('highlightSearchWords', () => {
  it('highlights every occurrence of the words regardless of case and diacritics', () => {
    expect(highlightSearchWords('Kandidát umí Python, výborná řeč.', 'python rec')).toEqual([
      { text: 'Kandidát umí ', highlighted: false },
      { text: 'Python', highlighted: true },
      { text: ', výborná ', highlighted: false },
      { text: 'řeč', highlighted: true },
      { text: '.', highlighted: false },
    ])
  })

  it('returns the whole text when nothing matches', () => {
    expect(highlightSearchWords('Bez shody', 'python')).toEqual([{ text: 'Bez shody', highlighted: false }])
  })
})

describe('matchesSearchQuery', () => {
  it('tells whether the text contains any word of the query', () => {
    expect(matchesSearchQuery('Účetnictví', 'ucetni')).toBe(true)
    expect(matchesSearchQuery('laravel', 'php laravel')).toBe(true)
    expect(matchesSearchQuery('symfony', 'laravel')).toBe(false)
  })
})
