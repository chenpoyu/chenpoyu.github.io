// 每頁的 SEO 資料：執行時（router 更新 <head>）與打包後（scripts/prerender.js 產生靜態 HTML）共用。
// 這個檔案也會在 Node 裡直接執行，所以不能使用 Quasar 的路徑別名或瀏覽器 API。

export const SITE_URL = 'https://poyu-chen.pyvot.uk'
export const DEFAULT_LOCALE = 'zh-tw'

export const LOCALES = {
  'zh-tw': { prefix: '', htmlLang: 'zh-TW', hreflang: 'zh-Hant-TW', ogLocale: 'zh_TW' },
  'en-us': { prefix: '/en', htmlLang: 'en', hreflang: 'en', ogLocale: 'en_US' }
}

const OG_SITE = `${SITE_URL}/images/og-site.png`

export const PAGES = [
  {
    key: 'home',
    path: '/',
    image: OG_SITE,
    priority: '1.0',
    'zh-tw': {
      title: '陳柏妤 Poyu Chen｜研發經理',
      description:
        '陳柏妤，奇雲國際研發經理。13 年軟體開發與技術管理經驗，做過車聯網、多品牌會員 SSO、零售電商與 IoT 系統現代化，近年專注把 AI 放進工程流程。',
      keywords: '陳柏妤,Poyu Chen,研發經理,系統架構,車聯網,物聯網,SSO,電商平台,AI 工程流程,技術管理'
    },
    'en-us': {
      title: 'Poyu Chen 陳柏妤 | R&D Manager',
      description:
        'Poyu Chen, R&D Manager at Keywin. Thirteen years in software engineering and leadership across connected vehicles, multi-brand SSO, retail e-commerce and IoT modernization, now focused on bringing AI into the engineering process.',
      keywords: 'Poyu Chen,R&D Manager,systems architecture,connected vehicles,IoT,SSO,e-commerce,AI engineering,engineering leadership'
    }
  },
  {
    key: 'cases',
    path: '/cases',
    image: OG_SITE,
    priority: '0.9',
    'zh-tw': {
      title: '代表案例｜車聯網・會員 SSO・IoT 現代化・AI 工程流程｜陳柏妤',
      description:
        '車廠車聯網平台、多品牌會員 SSO、零售電商、營運中 IoT 系統現代化與雲邊 IoT 平台的實際做法與結果，以及我用 AI 開發的七段流程和上線作品。',
      keywords: '代表案例,系統架構,車聯網,會員整合,SSO,電商,IoT 現代化,AI 開發工作流,上線作品'
    },
    'en-us': {
      title: 'Selected Work | Connected Vehicles, SSO, IoT & AI Engineering | Poyu Chen',
      description:
        'How I approached an automaker connected-vehicle platform, multi-brand SSO, retail e-commerce, live IoT modernization and a cloud/edge IoT platform, plus my seven-stage AI development workflow and shipped projects.',
      keywords: 'case studies,systems architecture,connected vehicles,SSO,e-commerce,IoT modernization,AI development workflow,shipped projects'
    }
  },
  {
    key: 'about',
    path: '/about',
    image: OG_SITE,
    priority: '0.8',
    'zh-tw': {
      title: '關於與聯絡｜陳柏妤 Poyu Chen',
      description:
        '從 Java 工程師到研發經理的 13 年經歷、擅長領域與聯絡方式。歡迎技術交流與合作討論。',
      keywords: '陳柏妤,Poyu Chen,經歷,研發經理,技術管理,聯絡'
    },
    'en-us': {
      title: 'About & Contact | Poyu Chen 陳柏妤',
      description:
        'Thirteen years from Java engineer to R&D Manager, my strengths and how to reach me. Happy to exchange ideas and discuss collaboration.',
      keywords: 'Poyu Chen,about,experience,R&D Manager,engineering leadership,contact'
    }
  }
]

// 改版前的網址：轉到新頁面
export const REDIRECTS = [
  { from: '/profile', to: '/about' },
  { from: '/work', to: '/about', hash: '#contact' },
  { from: '/tech-architecture', to: '/cases' },
  { from: '/ai-workflow', to: '/cases', hash: '#workflow' },
  { from: '/portfolio', to: '/cases', hash: '#shipped' }
]

export const NOT_FOUND = {
  'zh-tw': { title: '找不到頁面｜陳柏妤 Poyu Chen', description: '這個頁面不存在。' },
  'en-us': { title: 'Page not found | Poyu Chen', description: 'This page does not exist.' }
}

/** 由實際網址判斷語系，並取出不含語系前綴的路徑 */
export function splitLocale(fullPath) {
  if (fullPath === '/en' || fullPath.startsWith('/en/')) {
    const rest = fullPath.slice(3)
    return { locale: 'en-us', path: rest === '' ? '/' : rest }
  }
  return { locale: DEFAULT_LOCALE, path: fullPath || '/' }
}

/** 加上語系前綴；英文首頁為 /en/ */
export function localePath(path, locale) {
  const prefix = LOCALES[locale]?.prefix || ''
  if (!prefix) return path
  return path === '/' ? `${prefix}/` : `${prefix}${path}`
}

export function absoluteUrl(path, locale) {
  return `${SITE_URL}${localePath(path, locale)}`
}

export function findPage(path) {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path
  return PAGES.find((p) => p.path === clean)
}
