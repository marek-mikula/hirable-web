import type { Candidate, CandidateSource } from '~/repositories/resources'
import type { MergeAttribute } from '~/repositories/candidate/inputs'

export const mergeAttributes: MergeAttribute[] = [
  'firstname',
  'lastname',
  'gender',
  'language',
  'email',
  'phone',
  'linkedin',
  'instagram',
  'github',
  'portfolio',
  'birthDate',
  'experience',
]

export function getCandidateSourceLabel(source: CandidateSource, translate: (key: string) => string): string {
  return source.channel?.name ?? translate(`model.candidateSource.types.${source.type}`)
}

export function getMergeAttributeValue(candidate: Candidate, attribute: MergeAttribute): string | null {
  if (attribute === 'phone') {
    return candidate.phone
  }

  if (attribute === 'experience') {
    return candidate.experience.length > 0
      ? candidate.experience.map(experience => experience.employer ? `${experience.position} (${experience.employer})` : experience.position).join(', ')
      : null
  }

  const value = candidate[attribute]

  return value === null || value === '' ? null : value
}

export function getDifferingMergeAttributes(candidate: Candidate, mergedCandidate: Candidate): MergeAttribute[] {
  return mergeAttributes.filter((attribute) => {
    const mergedValue = getMergeAttributeValue(mergedCandidate, attribute)

    return mergedValue !== null && mergedValue !== getMergeAttributeValue(candidate, attribute)
  })
}

export function getMergedCandidatePath(path: string, candidateId: number): string {
  return path.replace(/^\/candidates\/\d+/, `/candidates/${candidateId}`)
}
