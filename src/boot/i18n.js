import { defineBoot as boot } from '#q-app'
import { createI18n } from 'vue-i18n'
import messages from 'src/i18n'
import { localePath } from 'src/seo/pages.js'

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
  // 樣板裡用 $lp('/about') 產生含語系前綴的站內網址
  app.config.globalProperties.$lp = (path) => localePath(path, i18n.global.locale.value)
})

export { i18n }
