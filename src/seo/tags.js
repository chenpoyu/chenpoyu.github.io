// 產生某一頁的 <head> SEO 標籤清單。瀏覽器（head.js）與 Node（scripts/prerender.js）共用。
import { LOCALES, NOT_FOUND, absoluteUrl } from './pages.js'

const OG_DEFAULT = 'https://chenpoyu.github.io/images/og-site.png'

/**
 * @param {object|null} page  PAGES 裡的一筆；null 代表 404
 * @param {string} locale     'zh-tw' | 'en-us'
 * @returns {{ title: string, htmlLang: string, tags: Array<{ tag: string, key: string, attrs: object }> }}
 */
export function buildHead(page, locale) {
  const loc = LOCALES[locale]
  const text = page ? page[locale] : NOT_FOUND[locale]
  const image = page ? page.image : OG_DEFAULT
  const tags = []
  const meta = (key, attrs) => tags.push({ tag: 'meta', key, attrs })
  const link = (key, attrs) => tags.push({ tag: 'link', key, attrs })

  meta('description', { name: 'description', content: text.description })
  if (text.keywords) meta('keywords', { name: 'keywords', content: text.keywords })

  if (!page) {
    meta('robots', { name: 'robots', content: 'noindex' })
  }

  meta('og:type', { property: 'og:type', content: 'website' })
  meta('og:site_name', { property: 'og:site_name', content: 'Poyu Chen 陳柏妤' })
  meta('og:title', { property: 'og:title', content: text.title })
  meta('og:description', { property: 'og:description', content: text.description })
  meta('og:image', { property: 'og:image', content: image })
  meta('og:image:width', { property: 'og:image:width', content: '1200' })
  meta('og:image:height', { property: 'og:image:height', content: '630' })
  meta('og:locale', { property: 'og:locale', content: loc.ogLocale })
  Object.entries(LOCALES)
    .filter(([key]) => key !== locale)
    .forEach(([key, other]) => meta(`og:locale:alternate:${key}`, { property: 'og:locale:alternate', content: other.ogLocale }))

  meta('twitter:card', { name: 'twitter:card', content: 'summary_large_image' })
  meta('twitter:title', { name: 'twitter:title', content: text.title })
  meta('twitter:description', { name: 'twitter:description', content: text.description })
  meta('twitter:image', { name: 'twitter:image', content: image })

  if (page) {
    const url = absoluteUrl(page.path, locale)
    meta('og:url', { property: 'og:url', content: url })
    link('canonical', { rel: 'canonical', href: url })
    Object.entries(LOCALES).forEach(([key, other]) => {
      link(`alternate:${key}`, { rel: 'alternate', hreflang: other.hreflang, href: absoluteUrl(page.path, key) })
    })
    link('alternate:x-default', { rel: 'alternate', hreflang: 'x-default', href: absoluteUrl(page.path, 'zh-tw') })
  }

  return { title: text.title, htmlLang: loc.htmlLang, tags }
}
