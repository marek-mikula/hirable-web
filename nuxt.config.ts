import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({

  modules: [
    ['@cssninja/nuxt-toaster', {
      installPlugin: false, // disable the default plugin
    }],
    '@nuxtjs/i18n',
    ['@nuxt/eslint', {
      config: {
        stylistic: true,
        typescript: {
          tsconfigPath: './.nuxt/tsconfig.app.json',
        },
      },
    }],
  ],

  devtools: {
    enabled: process.env.APP_ENV === 'local', // enable dev tools only on local environment
  },
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: {
        class: 'bg-canvas',
      },
      meta: [
        { name: 'color-scheme', content: 'dark' },
        { name: 'theme-color', content: '#0a101c' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', sizes: '48x48', href: '/favicon/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon/apple-touch-icon.png' },
        { rel: 'manifest', href: '/favicon/site.webmanifest' },
      ],
    },
  },

  css: [
    '~/assets/css/main.css',
  ],

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.API_BASE_URL || 'http://localhost',
      contactEmail: process.env.APP_CONTACT_EMAIL || 'info@hirable.cz',
    },
    env: process.env.APP_ENV,
    url: process.env.APP_URL || 'http://localhost:3000',
    apiServerBaseUrl: process.env.API_SERVER_BASE_URL || 'http://host.docker.internal',
    sessionCookie: process.env.SESSION_COOKIE || 'session',
  },

  devServer: {
    host: process.env.HOST || 'localhost',
    port: parseInt(process.env.PORT || '3000'),
  },

  experimental: {
    defaults: {
      useAsyncData: {
        deep: true,
      },
    },
  },
  compatibilityDate: '2026-11-09',

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  telemetry: false,

  i18n: {
    langDir: 'locales',
    locales: [
      {
        code: 'en',
        language: 'en-US',
        name: 'English',
        file: {
          path: 'en.json',
          cache: true,
        },
      },
      {
        code: 'cs',
        language: 'cs-CZ',
        name: 'Čeština',
        file: {
          path: 'cs.json',
          cache: true,
        },
      },
    ],
    compilation: {
      strictMessage: false,
    },
    strategy: 'no_prefix',
    defaultLocale: process.env.APP_LOCALE || 'en',
    detectBrowserLanguage: {
      fallbackLocale: process.env.APP_LOCALE || 'en',
      // redirectOn: 'root', // not using prefix strategy
      useCookie: true,
      cookieKey: '_locale',
      cookieSecure: process.env.APP_ENV !== 'local',
    },
    // routesNameSeparator: '___', // not using prefix strategy
    debug: false,
  },
})
