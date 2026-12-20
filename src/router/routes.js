import { LOCALES } from 'src/seo/pages.js'

const pages = [
  { key: 'home', path: '', component: () => import('pages/Home.vue') },
  { key: 'profile', path: 'profile', component: () => import('pages/profile/Profile.vue') },
  { key: 'work', path: 'work', component: () => import('pages/work/Services.vue') },
  { key: 'tech-architecture', path: 'tech-architecture', component: () => import('pages/TechArchitecture.vue') },
  { key: 'ai-workflow', path: 'ai-workflow', component: () => import('pages/ai-workflow/AiWorkflow.vue') }
]

// 中文在根目錄（/profile），英文在 /en 底下（/en/profile）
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
    // 舊網址：作品集已併入 AI 開發工作流
    { path: 'portfolio', redirect: `${prefix}/ai-workflow` }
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
