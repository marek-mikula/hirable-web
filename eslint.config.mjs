import vueI18n from '@intlify/eslint-plugin-vue-i18n'
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    name: 'hirable/javascript',
    rules: {
      'no-console': ['warn', { allow: ['error', 'warn'] }],
    },
  },
  {
    name: 'hirable/typescript',
    files: ['**/*.ts', '**/*.vue'],
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/restrict-plus-operands': ['error', { allowNumberAndString: true }],
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
    },
  },
  {
    name: 'hirable/vue',
    files: ['**/*.vue'],
    rules: {
      'vue/block-order': ['error', { order: ['template', 'script', 'style'] }],
      'vue/component-api-style': ['error', ['script-setup']],
      'vue/define-emits-declaration': ['error', 'type-based'],
      'vue/define-macros-order': ['error', { order: ['defineProps', 'defineEmits'] }],
      'vue/define-props-declaration': ['error', 'type-based'],
      'vue/no-unused-refs': 'error',
      'vue/no-v-html': 'error',
      'vue/require-default-prop': 'off',
    },
  },
  ...vueI18n.configs['flat/recommended'],
  {
    name: 'hirable/i18n',
    settings: {
      'vue-i18n': {
        localeDir: './i18n/locales/*.json',
        messageSyntaxVersion: '^11.0.0',
      },
    },
    rules: {
      '@intlify/vue-i18n/no-html-messages': 'off',
      '@intlify/vue-i18n/no-missing-keys': 'error',
      '@intlify/vue-i18n/no-missing-keys-in-other-locales': 'error',
      '@intlify/vue-i18n/no-raw-text': ['error', { ignorePattern: '^[^A-Za-zÀ-ž]+$' }],
      '@intlify/vue-i18n/valid-message-syntax': 'error',
    },
  },
  {
    name: 'hirable/i18n-placeholders',
    files: [
      'components/dataGrid/FilterModal.vue',
      'pages/candidates/[[]id]/evaluation.vue',
      'pages/candidates/[[]id]/history.vue',
      'pages/components.vue',
      'pages/index.vue',
      'pages/positions/[[]id]/advertisements.vue',
      'pages/positions/[[]id]/statistics.vue',
      'pages/search.vue',
    ],
    rules: {
      '@intlify/vue-i18n/no-raw-text': 'off',
    },
  },
)
