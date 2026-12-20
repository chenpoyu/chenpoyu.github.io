import { LOCALES, REDIRECTS } from 'src/seo/pages.js'

const pages = [
  { key: 'home', path: '', component: () => import('pages/Home.vue') },
  { key: 'cases', path: 'cases', component: () => import('pages/Cases.vue') },
  { key: 'about', path: 'about', component: () => import('pages/About.vue') }
]

// 中文在根目錄（/about），英文在 /en 底下（/en/about）
const localeRoutes = Object.entries(LOCALES).map(([locale, { prefix }]) => ({
  path: prefix || '/',
  component: () => import('layouts/MainLayout.vue'),
  children: [
    ...pages.map((page) => ({
      path: page.path,
      name: `${page.key}:${locale}`,
      component: page.component,
      meta: { pageKey: page.key, locale }
    })),
    // 改版前的網址轉到新頁面（直接開啟時由 scripts/prerender.js 產生的轉址頁處理）
    ...REDIRECTS.map(({ from, to, hash }) => ({
      path: from.slice(1),
      redirect: { path: `${prefix}${to}`, hash: hash || '' }
    }))
  ]
}))

const routes = [
  ...localeRoutes,

  // Always leave this as last one
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/Error404.vue'),
    meta: { pageKey: null }
  }
]

export default routes
