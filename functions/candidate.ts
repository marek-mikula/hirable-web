import type { CandidateSource } from '~/repositories/resources'

export function getCandidateSourceLabel(source: CandidateSource, translate: (key: string) => string): string {
  return source.channel?.name ?? translate(`model.candidateSource.types.${source.type}`)
}
