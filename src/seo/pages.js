// 每頁的 SEO 資料：執行時（router 更新 <head>）與打包後（scripts/prerender.js 產生靜態 HTML）共用。
// 這個檔案也會在 Node 裡直接執行，所以不能使用 Quasar 的路徑別名或瀏覽器 API。

export const SITE_URL = 'https://chenpoyu.github.io'
export const DEFAULT_LOCALE = 'zh-tw'

export const LOCALES = {
  'zh-tw': { prefix: '', htmlLang: 'zh-TW', hreflang: 'zh-Hant-TW', ogLocale: 'zh_TW' },
  'en-us': { prefix: '/en', htmlLang: 'en', hreflang: 'en', ogLocale: 'en_US' }
}

const OG_SITE = `${SITE_URL}/images/og-site.png`
const OG_PORTFOLIO = `${SITE_URL}/images/portfolio/og-portfolio.png`

export const PAGES = [
  {
    key: 'home',
    path: '/',
    image: OG_SITE,
    priority: '1.0',
    'zh-tw': {
      title: '陳柏妤 Poyu Chen｜研發經理・技術顧問・系統架構',
      description:
        '13 年以上軟體開發與技術管理經驗，現任奇雲國際研發經理。專注車聯網／物聯網、SSO 會員整合與高流量電商平台的系統架構，並提供技術顧問與 AI 開發工作流導入。',
      keywords: '陳柏妤,Poyu Chen,研發經理,技術顧問,系統架構,車聯網,物聯網,SSO,電商平台,AI 開發工作流'
    },
    'en-us': {
      title: 'Poyu Chen 陳柏妤 | R&D Manager, Technical Advisor & Systems Architect',
      description:
        'R&D Manager at Keywin with 13+ years in software engineering and technical leadership. Systems architecture for IoT and connected vehicles, SSO membership platforms and high-traffic commerce, plus technical advisory and AI-assisted development workflows.',
      keywords: 'Poyu Chen,R&D Manager,technical advisor,systems architecture,IoT,connected vehicles,SSO,e-commerce,AI development workflow'
    }
  },
  {
    key: 'profile',
    path: '/profile',
    image: OG_SITE,
    priority: '0.8',
    'zh-tw': {
      title: '關於我｜陳柏妤 Poyu Chen',
      description:
        '從工程師到研發管理者的 13 年歷程：Java / Spring Boot、.NET Core、Vue.js、React 技術棧，帶領 32 至 40 人團隊，現任奇雲國際研發經理。',
      keywords: '陳柏妤,Poyu Chen,經歷,研發經理,技術管理,Java,Spring Boot,.NET Core,Vue.js,React'
    },
    'en-us': {
      title: 'About | Poyu Chen 陳柏妤',
      description:
        '13 years from engineer to R&D leader: Java / Spring Boot, .NET Core, Vue.js and React, leading teams of 32 to 40 engineers. Currently R&D Manager at Keywin.',
      keywords: 'Poyu Chen,about,R&D Manager,engineering leadership,Java,Spring Boot,.NET Core,Vue.js,React'
    }
  },
  {
    key: 'work',
    path: '/work',
    image: OG_SITE,
    priority: '0.9',
    'zh-tw': {
      title: '技術顧問服務｜系統架構・關鍵開發・團隊培訓｜陳柏妤',
      description:
        '提供系統架構設計與諮詢、關鍵程式開發、團隊管理與培訓。實際案例包含納智捷車聯網、康是美電商、統一集團會員 SSO 整合。',
      keywords: '技術顧問,系統架構諮詢,程式開發,團隊培訓,技術管理,車聯網,電商,SSO'
    },
    'en-us': {
      title: 'Technical Advisory | Architecture, Critical Delivery & Team Coaching | Poyu Chen',
      description:
        'System architecture design and review, hands-on delivery for critical builds, and engineering team management and coaching. Case work includes Luxgen connected vehicles, Cosmed e-commerce and Uni-President group SSO.',
      keywords: 'technical advisory,architecture consulting,software delivery,team coaching,connected vehicles,e-commerce,SSO'
    }
  },
  {
    key: 'tech-architecture',
    path: '/tech-architecture',
    image: OG_SITE,
    priority: '0.8',
    'zh-tw': {
      title: '架構案例｜跨系統整合・SSO・高流量平台｜陳柏妤',
      description:
        '聚焦跨系統整合、會員身分治理、車聯網／物聯網事件流與高流量平台等架構案例，說明我如何做技術判斷與設計收斂。',
      keywords: '架構案例,系統架構,跨系統整合,SSO,會員整合,物聯網,車聯網,高流量平台'
    },
    'en-us': {
      title: 'Architecture Case Studies | Integration, SSO & High-Traffic Platforms | Poyu Chen',
      description:
        'Case studies in cross-system integration, membership identity, IoT and connected-vehicle event pipelines and high-traffic platforms, and the technical judgment behind each design.',
      keywords: 'architecture case studies,system integration,SSO,identity,IoT,connected vehicles,high traffic'
    }
  },
  {
    key: 'ai-workflow',
    path: '/ai-workflow',
    image: OG_PORTFOLIO,
    priority: '0.8',
    'zh-tw': {
      title: 'AI 開發工作流｜多模型分工・交叉審查・人工關卡｜陳柏妤',
      description:
        '我如何把 AI 放進工程流程：設計、實作、審查由不同 AI 分工，關鍵階段由人確認，並用測試與部署證據把關。附企業導入方式與上線作品。',
      keywords: 'AI 開發工作流,AI 工程流程導入,Claude Code,Codex,交叉審查,Human Gate,AI 導入顧問,上線作品'
    },
    'en-us': {
      title: 'AI Development Workflow | Multi-Model Roles, Cross-Review & Human Gates | Poyu Chen',
      description:
        'How I bring AI into the engineering process: separate AIs design, build and review, people approve the key stages, and tests and deployment evidence decide what ships. Includes team adoption and shipped projects.',
      keywords: 'AI development workflow,AI engineering adoption,Claude Code,Codex,cross-review,human gate,AI consulting,shipped projects'
    }
  }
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
