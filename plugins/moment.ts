import moment from 'moment'
import { czechMomentSpecification } from '~/i18n/moment/cs'

export default defineNuxtPlugin({
  name: 'moment',
  setup() {
    // set needed translations for languages
    moment.updateLocale('cs', czechMomentSpecification)

    const { user } = useAuth()
    const { locale } = useNuxtApp().$i18n

    // set correct moment locale by either user or i18n locale
    moment.locale(user.value?.language ?? locale.value)

    return {
      provide: {
        moment: moment,
      },
    }
  },
})
