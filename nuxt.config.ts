// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',

  // Nuxt 4 future compatibility
  future: {
    compatibilityVersion: 4,
  },

  // Modules
  modules: [
    '@nuxt/ui',
    '@nuxt/image',
    '@nuxt/content',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@pinia/nuxt',
    '@nuxt/eslint',
  ],

  // Dev tools
  devtools: { enabled: true },

  // TypeScript
  typescript: {
    strict: true,
    typeCheck: false,
  },

  // Runtime config
  runtimeConfig: {
    // Private keys (server-side only)
    apiSecret: '',
    // Public keys (exposed to client)
    public: {
      apiBase: '/api',
    },
  },

  // App config
  app: {
    head: {
      title: 'Website Builder',
      meta: [
        { name: 'description', content: 'A powerful website builder built with Nuxt 4' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },

  // CSS
  css: ['~/assets/css/main.css'],

  // Content module config
  content: {
    documentDriven: false,
  },
})
