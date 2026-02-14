import { getEnumValues } from '~/functions/common'
import { SEARCH_TAB } from '~/types/enums'
import type { HighlightedPart } from '~/types/common'

const contactQueryTabs = [SEARCH_TAB.CANDIDATES, SEARCH_TAB.USERS, SEARCH_TAB.CONTACTS]

function normalizeSearchText(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

function getSearchWords(query: string): string[] {
  return query.split(/[\s,]+/).map(normalizeSearchText).filter(word => word.length > 0)
}

export function isContactQuery(query: string): boolean {
  const trimmedQuery = query.trim()

  return /^\S+@\S+\.\S+$/.test(trimmedQuery) || /^\+?[\d\s()-]{6,}$/.test(trimmedQuery)
}

export function resolveSearchTab(query: string, counts: Partial<Record<SEARCH_TAB, number>>, requestedTab: SEARCH_TAB | null): SEARCH_TAB | null {
  const hasResults = (tab: SEARCH_TAB): boolean => (counts[tab] ?? 0) > 0

  if (requestedTab !== null && hasResults(requestedTab)) {
    return requestedTab
  }

  const preferredTabs = isContactQuery(query) ? contactQueryTabs : []

  return preferredTabs.find(hasResults) ?? getEnumValues(SEARCH_TAB).find(hasResults) ?? null
}

export function getSearchResultLink(tab: SEARCH_TAB, id: number, positionId: number | null = null): string {
  const links: Record<SEARCH_TAB, string> = {
    [SEARCH_TAB.CANDIDATES]: `/candidates/${id}`,
    [SEARCH_TAB.POSITIONS]: `/positions/${id}`,
    [SEARCH_TAB.ADVERTISEMENTS]: `/positions/${positionId}/advertisements/${id}`,
    [SEARCH_TAB.USERS]: '/company/users',
    [SEARCH_TAB.CONTACTS]: '/company/contacts',
  }

  return links[tab]
}

export function highlightSearchWords(text: string, query: string): HighlightedPart[] {
  const characters = Array.from(text)
  const characterIndexes: number[] = []
  let normalizedText = ''

  characters.forEach((character, index) => {
    const normalizedCharacter = normalizeSearchText(character)
    normalizedText += normalizedCharacter
    characterIndexes.push(...Array<number>(normalizedCharacter.length).fill(index))
  })

  const highlightedCharacters = characters.map(() => false)

  for (const word of getSearchWords(query)) {
    let position = normalizedText.indexOf(word)

    while (position !== -1) {
      for (let offset = 0; offset < word.length; offset++) {
        highlightedCharacters[characterIndexes[position + offset]!] = true
      }

      position = normalizedText.indexOf(word, position + word.length)
    }
  }

  return characters.reduce<HighlightedPart[]>((parts, character, index) => {
    const lastPart = parts.at(-1)

    if (lastPart && lastPart.highlighted === highlightedCharacters[index]) {
      lastPart.text += character
    }
    else {
      parts.push({ text: character, highlighted: highlightedCharacters[index]! })
    }

    return parts
  }, [])
}

export function matchesSearchQuery(text: string, query: string): boolean {
  return highlightSearchWords(text, query).some(part => part.highlighted)
}
