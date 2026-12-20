// 換頁時更新 <head>：標題、描述、Open Graph、canonical 與語系對照。
import { buildHead } from './tags.js'

const MANAGED = 'data-seo'

export function applyHead(page, locale) {
  const { title, htmlLang, tags } = buildHead(page, locale)

  document.title = title
  document.documentElement.setAttribute('lang', htmlLang)

  // 先移除上一頁的標籤（包含打包時寫進靜態 HTML 的），再寫入這一頁的
  document.head.querySelectorAll(`[${MANAGED}]`).forEach((el) => el.remove())

  tags.forEach(({ tag, key, attrs }) => {
    const el = document.createElement(tag)
    Object.entries(attrs).forEach(([name, value]) => el.setAttribute(name, value))
    el.setAttribute(MANAGED, key)
    document.head.appendChild(el)
  })
}
