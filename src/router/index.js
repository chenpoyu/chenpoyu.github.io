import { defineRouter as route } from '#q-app'
import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'
import { i18n } from 'src/boot/i18n'
import { PAGES, DEFAULT_LOCALE, splitLocale } from 'src/seo/pages.js'
import { applyHead } from 'src/seo/head.js'

export default route(function () {
  const Router = createRouter({
    scrollBehavior: (to, from, savedPosition) => {
      if (savedPosition) return savedPosition
      if (to.hash) {
        // 用 offsetTop 計算位置：進場動畫的 transform 會讓 getBoundingClientRect 偏移
        return new Promise((resolve) => {
          window.setTimeout(() => {
            const el = document.getElementById(to.hash.slice(1))
            if (!el) return resolve({ left: 0, top: 0 })
            let top = 0
            for (let node = el; node; node = node.offsetParent) top += node.offsetTop
            resolve({ left: 0, top: Math.max(top - 80, 0), behavior: 'smooth' })
          }, 50)
        })
      }
      return { left: 0, top: 0 }
    },
    routes,
    // 每頁都有自己的網址，搜尋引擎才能分別收錄
    history: createWebHistory()
  })

  // 語系跟著網址走：/en/... 是英文，其餘是中文
  Router.beforeEach((to) => {
    const locale = to.meta.locale || splitLocale(to.path).locale || DEFAULT_LOCALE
    if (i18n.global.locale.value !== locale) {
      i18n.global.locale.value = locale
    }
  })

  Router.afterEach((to) => {
    const locale = to.meta.locale || splitLocale(to.path).locale
    const page = to.meta.pageKey ? PAGES.find((p) => p.key === to.meta.pageKey) : null
    applyHead(page, locale)
  })

  return Router
})
