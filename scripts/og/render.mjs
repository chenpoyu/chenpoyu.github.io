// 把 scripts/og/*.html 轉成 1200×630 的分享預覽圖（PNG）。
// 用法：node scripts/og/render.mjs（需要可 import 的 playwright-core 與本機 Chrome）
import { chromium } from 'playwright-core'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const out = resolve(here, '../../public/images')
const jobs = [
  ['og-site.html', 'og-site.png'],
  ['og-ai-workflow.html', 'og-ai-workflow.png']
]
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
})
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
for (const [src, dest] of jobs) {
  await page.goto(`file://${resolve(here, src)}`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: resolve(out, dest) })
  console.log('wrote', dest)
}
await browser.close()
