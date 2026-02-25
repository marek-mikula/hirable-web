import type { Candidate } from '~/repositories/resources'

export interface CandidateMergeModalExpose {
  open(mergedCandidate: Candidate): void
  close(): void
}
