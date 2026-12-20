import { defineBoot as boot } from '#q-app'
import { createI18n } from 'vue-i18n'
import messages from 'src/i18n'

const i18n = createI18n({
  locale: 'zh-tw',
  fallbackLocale: 'zh-tw',
  legacy: false,
  globalInjection: true,
  messages
})

export default boot(({ app }) => {
  // Set i18n instance on app
  app.use(i18n)
})

export { i18n }
