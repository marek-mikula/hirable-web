import { describe, expect, it } from 'vitest'
import { getCandidateSourceLabel, getDifferingMergeAttributes, getMergeAttributeValue, getMergedCandidatePath } from '~/functions/candidate'
import type { Candidate, CandidateSource } from '~/repositories/resources'
import { CANDIDATE_SOURCE_TYPE, GENDER, LANGUAGE } from '~/types/enums'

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

function candidate(overrides: Partial<Candidate> = {}): Candidate {
  return {
    id: 1,
    companyId: 1,
    language: LANGUAGE.CS,
    gender: null,
    firstname: 'Jan',
    lastname: 'Novák',
    fullName: 'Jan Novák',
    email: 'jan@example.com',
    phonePrefix: '+420',
    phoneNumber: '777123456',
    phone: '+420777123456',
    linkedin: null,
    linkedinUsername: null,
    instagram: null,
    github: null,
    portfolio: null,
    birthDate: null,
    experience: [],
    tags: [],
    createdAt: '2026-11-14T10:00:00+01:00',
    updatedAt: '2026-11-14T10:00:00+01:00',
    ...overrides,
  }
}

describe('getMergeAttributeValue', () => {
  it('returns the phone and the experience as text', () => {
    expect(getMergeAttributeValue(candidate(), 'phone')).toBe('+420777123456')
    expect(getMergeAttributeValue(candidate({
      experience: [{ position: 'Developer', employer: 'Acme', from: null, to: null, description: null }],
    }), 'experience')).toBe('Developer (Acme)')
    expect(getMergeAttributeValue(candidate({
      experience: [{ position: 'Developer', employer: null, from: null, to: null, description: null }],
    }), 'experience')).toBe('Developer')
    expect(getMergeAttributeValue(candidate(), 'experience')).toBeNull()
  })

  it('returns null for empty values', () => {
    expect(getMergeAttributeValue(candidate(), 'github')).toBeNull()
    expect(getMergeAttributeValue(candidate({ gender: GENDER.MALE }), 'gender')).toBe(GENDER.MALE)
  })
})

describe('getDifferingMergeAttributes', () => {
  it('returns filled attributes of the merged candidate that differ', () => {
    expect(getDifferingMergeAttributes(
      candidate(),
      candidate({ email: 'jan.novak@example.com', github: 'https://github.com/jan', linkedin: null }),
    )).toEqual(['email', 'github'])
  })
})

describe('getMergedCandidatePath', () => {
  it('replaces the candidate id in the path', () => {
    expect(getMergedCandidatePath('/candidates/5/positions', 9)).toBe('/candidates/9/positions')
    expect(getMergedCandidatePath('/candidates/5', 9)).toBe('/candidates/9')
  })
})
