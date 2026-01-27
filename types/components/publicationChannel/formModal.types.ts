import type { PublicationChannel } from '~/repositories/resources'

export interface PublicationChannelFormModalExpose {
  open(publicationChannel?: PublicationChannel): void
  close(): void
}
