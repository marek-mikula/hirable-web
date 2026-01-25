import type { PublicationChannel } from '~/repositories/resources'

export interface PublicationChannelUpdateModalExpose {
  open(publicationChannel: PublicationChannel): void
  close(): void
}
