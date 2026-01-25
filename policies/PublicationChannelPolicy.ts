import type { PublicationChannel } from '~/repositories/resources'
import { ROLE } from '~/types/enums'

export class PublicationChannelPolicy {
  public index(): boolean {
    const { user } = useAuth()

    return user.value?.companyRole === ROLE.ADMIN
  }

  public store(): boolean {
    return this.index()
  }

  public update(publicationChannel: PublicationChannel): boolean {
    return publicationChannel.isCustom && this.index()
  }

  public delete(publicationChannel: PublicationChannel): boolean {
    return this.update(publicationChannel)
  }
}
