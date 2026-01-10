import tooltip from '~/directives/tooltip'

export default defineNuxtPlugin({
  name: 'directives',
  setup(nuxtApp) {
    nuxtApp.vueApp.directive('tooltip', tooltip)
  },
})
