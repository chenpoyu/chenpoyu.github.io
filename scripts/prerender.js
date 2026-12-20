// 打包後執行：替每一頁、每個語系產生帶有正確 <head> 的靜態 HTML，並產生 sitemap.xml 與 404.html。
// 這樣不執行 JavaScript 的爬蟲（Facebook、LINE、部分搜尋引擎）也能讀到每頁的標題、描述與分享圖。
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PAGES, LOCALES, REDIRECTS, localePath, absoluteUrl } from '../src/seo/pages.js'
import { buildHead } from '../src/seo/tags.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist', 'spa')
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const escapeAttr = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeText = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function render(page, locale) {
  const { title, htmlLang, tags } = buildHead(page, locale)
  const headTags = tags
    .map(({ tag, key, attrs }) => {
      const attrText = Object.entries({ ...attrs, 'data-seo': key })
        .map(([name, value]) => `${name}="${escapeAttr(value)}"`)
        .join(' ')
      return `<${tag} ${attrText}>`
    })
    .join('')

  let html = template
  if (!/<title>[\s\S]*?<\/title>/.test(html) || !/<html[^>]*>/.test(html) || !html.includes('</head>')) {
    throw new Error('dist/spa/index.html 的結構和預期不同，無法寫入 SEO 標籤')
  }
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeText(title)}</title>`)
  html = html.replace(/<html[^>]*>/, `<html lang="${htmlLang}">`)
  html = html.replace('</head>', `${headTags}</head>`)
  return html
}

function write(relPath, html) {
  const file = join(dist, relPath)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

// GitHub Pages 會把 /about 對應到 about.html，不會多一次轉址
function outputFile(path, locale) {
  const url = localePath(path, locale)
  return url.endsWith('/') ? `${url.slice(1)}index.html` : `${url.slice(1)}.html`
}

let count = 0
for (const page of PAGES) {
  for (const locale of Object.keys(LOCALES)) {
    write(outputFile(page.path, locale), render(page, locale))
    count++
  }
}

// 改版前的網址：產生轉址頁，舊連結與搜尋結果會被帶到新頁面
for (const { from, to, hash = '' } of REDIRECTS) {
  for (const [locale, { htmlLang }] of Object.entries(LOCALES)) {
    // 用相對路徑，本機測試與正式網域都能轉址
    const target = `${localePath(to, locale)}${hash}`
    const href = escapeAttr(target)
    write(
      outputFile(from, locale),
      `<!DOCTYPE html>\n<html lang="${htmlLang}"><head><meta charset="utf-8"><title>Poyu Chen</title>` +
        `<link rel="canonical" href="${escapeAttr(absoluteUrl(to, locale))}"><meta name="robots" content="noindex">` +
        `<meta http-equiv="refresh" content="0; url=${href}"><script>location.replace(${JSON.stringify(target)})</script>` +
        `</head><body><a href="${href}">${escapeText(target)}</a></body></html>\n`
    )
  }
}

// 不存在的網址：GitHub Pages 會回 404 並顯示這個檔案，前端路由再顯示 404 頁
write('404.html', render(null, 'zh-tw'))

const today = new Date().toISOString().slice(0, 10)
const urls = PAGES.flatMap((page) =>
  Object.keys(LOCALES).map((locale) => {
    const alternates = Object.entries(LOCALES)
      .map(([key, loc]) => `    <xhtml:link rel="alternate" hreflang="${loc.hreflang}" href="${absoluteUrl(page.path, key)}"/>`)
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(page.path, 'zh-tw')}"/>`)
      .join('\n')
    return `  <url>\n    <loc>${absoluteUrl(page.path, locale)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${page.priority}</priority>\n${alternates}\n  </url>`
  })
)
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
)

console.log(`prerender: ${count} pages, ${REDIRECTS.length * Object.keys(LOCALES).length} redirects, 404.html, sitemap.xml (${urls.length} URLs)`)
