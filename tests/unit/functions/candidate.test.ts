import { describe, expect, it } from 'vitest'
import { getCandidateSourceLabel } from '~/functions/candidate'
import type { CandidateSource } from '~/repositories/resources'
import { CANDIDATE_SOURCE_TYPE } from '~/types/enums'

function source(overrides: Partial<CandidateSource> = {}): CandidateSource {
  return {
    id: 1,
    type: CANDIDATE_SOURCE_TYPE.MANUAL_IMPORT,
    channelId: null,
    advertisementPublicationId: null,
    positionId: null,
    applicationId: null,
    userId: null,
    createdAt: '2026-11-14T10:00:00+01:00',
    channel: null,
    position: null,
    user: null,
    ...overrides,
  }
}

describe('getCandidateSourceLabel', () => {
  const translate = (key: string): string => `t:${key}`

  it('returns the name of the channel', () => {
    expect(getCandidateSourceLabel(source({
      channelId: 2,
      channel: { id: 2, key: 'linkedin', name: 'LinkedIn', isCustom: false },
    }), translate)).toBe('LinkedIn')
  })

  it('returns the translated type when the source has no channel', () => {
    expect(getCandidateSourceLabel(source(), translate)).toBe('t:model.candidateSource.types.manualImport')
    expect(getCandidateSourceLabel(source({ type: CANDIDATE_SOURCE_TYPE.POSITION_LINK }), translate)).toBe('t:model.candidateSource.types.positionLink')
  })
})
