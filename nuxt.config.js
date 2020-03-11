const colors = require('vuetify/es5/util/colors').default

module.exports = {
  srcDir: 'client/',

  mode: 'universal',

  head: {
    titleTemplate: '%s - ' + process.env.npm_package_name,
    title: process.env.npm_package_name || '',
    meta: [
      {
        charset: 'utf-8'
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1'
      },
      {
        hid: 'description',
        name: 'description',
        content: process.env.npm_package_description || ''
      }
    ],
    link: [
      {
        rel: 'icon',
        type: 'image/x-icon',
        href: '/favicon.ico'
      }
    ]
  },

  loading: {
    color: '#fff'
  },

  css: [
    '@/assets/styles/colors.scss',
    '@/assets/styles/normalize.css',
    '@/assets/styles/base.scss'
  ],

  plugins: [
    '@/plugins/globals',
    '~/plugins/tiptap-vuetify.js',
    {
      src: '~/plugins/vuetify-confirm.js',
      ssr: false
    },
    {
      src: '~/plugins/light-gallery.client',
      ssr: false
    },
    {
      src: '~/plugins/vue-notification',
      ssr: false
    },
    {
      src: '~/plugins/bar-chart',
      ssr: false
    }
  ],

  buildModules: ['@nuxtjs/eslint-module', '@nuxtjs/vuetify'],

  modules: ['@nuxtjs/axios', '@nuxtjs/pwa', '@nuxtjs/dotenv'],

  axios: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000'
  },

  vuetify: {
    customVariables: ['~/assets/variables.scss'],
    theme: {
      dark: false,
      themes: {
        dark: {
          primary: colors.blue.darken2,
          accent: colors.grey.darken3,
          secondary: colors.amber.darken3,
          info: colors.teal.lighten1,
          warning: colors.amber.base,
          error: colors.deepOrange.accent4,
          success: colors.green.accent3
        }
      }
    }
  },

  build: {
    transpile: ['vuetify/lib', 'tiptap-vuetify', 'vue-notifications'],

    extend(config, ctx) {}
  }
}
