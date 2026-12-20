# 陳柏妤 Poyu Chen｜個人網站

[English](./README.md) | 繁體中文

網址：<https://poyu-chen.pyvot.uk/>

研發經理陳柏妤的個人網站：我是誰、做過的代表案例、用 AI 開發的流程，以及聯絡方式。部落格是另一個專案，放在 `/my-blog/`。

## 頁面

| 頁面 | 網址 | 內容 |
| --- | --- | --- |
| 首頁 | `/` | 簡介、4 個數字、代表成就、做事方式、最近 3 篇部落格文章 |
| 代表案例 | `/cases` | 5 個系統案例（狀況／做法／結果，可開架構圖）、AI 開發七段流程、上線作品 |
| 關於 | `/about` | 自我介紹、經歷、擅長領域、聯絡方式（Email 與表單） |

- 英文版在 `/en/` 底下，例如 `/en/cases`。
- 客戶名稱一律匿名。
- 改版前的網址（`/profile`、`/work`、`/tech-architecture`、`/ai-workflow`、`/portfolio`）會轉到新頁面，對照表在 `src/seo/pages.js` 的 `REDIRECTS`。

## 技術

- Vue 3、Quasar 2（`@quasar/app-vite` 3）、Vue Router、Pinia、vue-i18n
- Mermaid：架構圖，使用者點「看架構圖」時才載入
- Formspree：聯絡表單
- GitHub Pages：推到 `master` 後由 GitHub Actions 建置並部署

## 開發

需要 Node.js 24。

```bash
npm ci          # 安裝相依套件
npm run dev     # 開發伺服器
npm run lint    # ESLint
npm run build   # 打包到 dist/spa，並產生每頁的靜態 HTML、轉址頁、404.html 與 sitemap.xml
```

## 專案結構

```
├── public/              # favicon、分享預覽圖、robots.txt
├── scripts/
│   ├── prerender.js     # 打包後產生每頁的靜態 HTML（含 SEO 標籤）、舊網址轉址頁、404.html、sitemap.xml
│   └── og/              # 分享預覽圖的原稿（HTML）與產圖腳本
├── src/
│   ├── components/      # ContactForm 與版面元件（BentoGrid、NodePipeline、VerticalStepper、BrowserFrame）
│   ├── composables/     # 主題、語系網址、進場動畫、部落格文章、結構化資料
│   ├── i18n/            # 文案：zh-tw、en-us（site.js 是三頁的內容）
│   ├── layouts/         # Header、MainLayout
│   ├── pages/           # Home、Cases、About、Error404
│   ├── router/          # 路由（中文在 /，英文在 /en/）
│   ├── seo/             # 每頁標題、描述、分享圖、hreflang 與舊網址對照
│   ├── stores/          # 導覽選單
│   └── utils/           # 結構化資料、架構圖、捲動動畫
└── index.html
```

## 修改內容

- 文案：`src/i18n/zh-tw/site.js` 與 `src/i18n/en-us/site.js`，兩個語言要一起改。
- 經歷：`src/i18n/*/index.js` 的 `experience.timeline`。
- 每頁的搜尋標題與描述：`src/seo/pages.js`。
- 分享預覽圖：改 `scripts/og/og-site.html`，再執行 `node scripts/og/render.mjs`（需要 `playwright-core` 與本機 Chrome）。

## 作者

陳柏妤 Poyu Chen，研發經理
- Email：chenpoyu1123@gmail.com
- GitHub：[@chenpoyu](https://github.com/chenpoyu)
