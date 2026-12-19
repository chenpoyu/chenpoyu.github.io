# 網站視覺重構規格書（SPEC）

> 版本：v1.0（2026-12-19）
> 適用範圍：`chenpoyu.github.io`（Quasar 2 + Vue 3 + Vite + SCSS + vue-i18n）
> 執行方式：依 `docs/redesign/PLAN.md` 分階段實作，每階段結束需 `npm run build` 通過並人工確認後才進下一階段。

---

## 0. 目標與不可違反的原則

**目標**：從「海軍藍 × 古銅金 × 襯線字 × 大圓角卡片」升級為「高精密工程美學（Precision Engineering / Architectural Minimalism）」，質感參考 Linear、Vercel。

**硬性原則（MUST）**

1. **內容不刪減**：所有文案、數據、案例、作品、表單都保留。文字一律走 i18n（`src/i18n/zh-tw/*`、`src/i18n/en-us/*`），**禁止在模板中寫死中文或英文字串**；新增的 UI 文字（如狀態徽章、篩選標籤）要同時新增 zh-tw 與 en-us 兩份 key。
2. **路由不變**：`/`、`/profile`、`/work`、`/tech-architecture`、`/ai-workflow`（alias `/portfolio`）、404。不新增、不合併頁面。
3. **Blog 不動**：Blog 是外部連結（`https://chenpoyu.github.io/my-blog/`），導覽列保留該連結，不改任何 Blog 樣式。
4. **數據以現有網站為準**（不採用原始規格的 10+/36+）：**13+ 年經驗、100+ 完成專案、40+ 最大團隊規模、20+ 技術領域**。
5. **雙主題**：預設深色（dark-first），可切換淺色；狀態存 `localStorage`（key：`poyu-theme`），並同時同步 `html[data-theme]` 與 Quasar `$q.dark`。
6. **RWD 斷點以 768px 為手機/平板分界**（`@media (max-width: 767px)`），不要沿用 Quasar `$q.screen.gt.xs`（600px）判斷手機版導覽列。
7. **不新增 npm 依賴**（Mermaid、Quasar extras 已足夠）。字體透過 Google Fonts 引入。
8. 不做無關重構（例如換狀態管理、改 build 設定）。

---

## 1. 設計系統（Design Tokens）

### 1.1 字體

在 `src/css/app.scss` 頂部**取代**現有 Manrope / Noto Serif TC 的 `@import`：

```scss
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+TC:wght@400;500;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
```

| 用途 | Token | 值 |
|---|---|---|
| 內文 / 中文 | `--font-body` | `'Plus Jakarta Sans', 'Noto Sans TC', 'PingFang TC', sans-serif` |
| 標題 | `--font-display` | `'Plus Jakarta Sans', 'Noto Sans TC', 'PingFang TC', sans-serif`；`font-weight: 700`；`letter-spacing: -0.02em` |
| 數據 / 編號 / 技術標籤 | `--font-mono` | `'JetBrains Mono', ui-monospace, monospace` |

既有變數 `--display-font`、`--body-font` 改為指向上述新變數（相容舊頁面）。

### 1.2 色彩（新增 `src/css/theme-tokens.css`，於 `app.scss` 最前面 import）

```css
:root,
[data-theme="dark"] {
  --bg-canvas: #0C0E0D;
  --bg-surface: #131715;
  --bg-surface-elevated: #1A201D;
  --bg-glass: rgba(19, 23, 21, 0.85);

  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-accent: rgba(16, 185, 129, 0.35);
  --border-gold: rgba(212, 175, 55, 0.35);
  --grid-line: rgba(16, 185, 129, 0.06);

  --text-primary: #F4F5F4;
  --text-secondary: #A3ABA6;
  --text-tertiary: #8A938E; /* 原 #6C7570，調亮以達 4.5:1 */

  --brand-emerald: #10B981;
  --brand-emerald-soft: rgba(16, 185, 129, 0.14);
  --brand-gold: #D4AF37;
  --brand-gold-soft: rgba(212, 175, 55, 0.14);

  --gradient-prosperity: linear-gradient(135deg, #10B981 0%, #D4AF37 100%);
  --glow-hero: radial-gradient(circle at 75% 40%, rgba(16, 185, 129, 0.16) 0%, rgba(212, 175, 55, 0.08) 45%, transparent 70%);

  /* 架構圖：兩種主題皆固定深色 */
  --diagram-bg: #0F1412;
  --diagram-node: #10B981;
  --diagram-flow: #D4AF37;
}

[data-theme="light"] {
  --bg-canvas: #F8F7F4;
  --bg-surface: #FFFFFF;
  --bg-surface-elevated: #F1EFEA;
  --bg-glass: rgba(248, 247, 244, 0.88);

  --border-subtle: rgba(20, 28, 24, 0.10);
  --border-accent: rgba(4, 120, 87, 0.30);
  --border-gold: rgba(180, 138, 62, 0.35);
  --grid-line: rgba(4, 120, 87, 0.05);

  --text-primary: #141C18;
  --text-secondary: #4A5550;
  --text-tertiary: #5C6862; /* 原 #78847E，調深以達 4.5:1 */

  --brand-emerald: #047857;
  --brand-emerald-soft: rgba(4, 120, 87, 0.10);
  --brand-gold: #7F5F22; /* 原 #B48A3E，加深以達文字對比 4.5:1 */
  --brand-gold-soft: rgba(180, 138, 62, 0.12);

  --gradient-prosperity: linear-gradient(135deg, #047857 0%, #8C6B2A 100%); /* 淺色模式終點由 #B48A3E 加深：按鈕白字對比 */
  --glow-hero: radial-gradient(circle at 75% 40%, rgba(180, 138, 62, 0.15) 0%, rgba(4, 120, 87, 0.08) 45%, transparent 70%);
}
```

> ⚠️ 命名衝突：原始規格的 `--text-muted` 與現有 `app.scss` 的 `--text-muted`（意義不同）衝突，新系統改名為 **`--text-tertiary`**。

### 1.3 舊變數相容層（Bridge）

`app.scss` 內 `:root` / `body.body--light` / `body.body--dark` 的舊變數**不直接刪除**，改為映射到新 token，讓尚未重構的區塊自動換色：

| 舊變數 | → 新 token |
|---|---|
| `--page-bg`, `--page-bg-alt`, `--background-color` | `--bg-canvas` |
| `--surface-base`, `--surface-strong`, `--table-backgound-color` | `--bg-surface` |
| `--surface-elevated`, `--surface-muted` | `--bg-surface-elevated` |
| `--surface-border`, `--input-border` | `--border-subtle` |
| `--text-strong`, `--font-color-primary` | `--text-primary` |
| `--text-muted` | `--text-secondary` |
| `--text-soft` | `--text-tertiary` |
| `--brand-gold`（舊 #a38a63） | `--brand-gold`（新值，同名直接覆蓋） |
| `--site-body-bg` | 網格底紋（見 1.5） |

Quasar SCSS 變數（`src/css/quasar.variables.scss`）：`$primary: #10B981`、`$accent: #D4AF37`、`$dark: #0C0E0D`、`$positive: #10B981`；`body--light` / `body--dark` 區塊中的 `--q-color-primary` 等改為對應主題的 emerald / gold 值（light 用 `#047857` / `#B48A3E`）。

### 1.4 幾何與間距（8 基準）

- 圓角：卡片、按鈕、容器 **8px**（`--radius: 8px`）；膠囊徽章 **9999px**（`--radius-pill`）。移除 ≥16px 的圓角。
- 陰影：移除厚重 `box-shadow`，改用 `1px solid var(--border-subtle)`。僅浮層（毛玻璃數據卡、下拉選單）可用一層極淡陰影。
- 間距：padding / margin / gap 只用 8 的倍數：`8 / 16 / 24 / 32 / 48 / 64 / 96px`。新增 token（名稱以倍數表示）：`--space-1`=8、`--space-2`=16、`--space-3`=24、`--space-4`=32、`--space-6`=48、`--space-8`=64、`--space-12`=96。
- 版心：`width: min(1200px, calc(100% - 48px)); margin-inline: auto`（手機 `calc(100% - 32px)`）。新增全域 class `.container`。

### 1.5 建築網格底紋

```css
body {
  background-color: var(--bg-canvas);
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 48px 48px;
  color: var(--text-primary);
  font-family: var(--font-body);
}
```

---

## 2. 主題切換（Theme）

新增 `src/composables/useTheme.js`：

```js
// 對外：{ theme (ref 'dark'|'light'), isDark (computed), setTheme(t), toggleTheme() }
// 規則：
// 1. 初始值 = localStorage['poyu-theme'] ?? 'dark'
// 2. apply(t)：document.documentElement.setAttribute('data-theme', t)
//              Dark.set(t === 'dark')   // import { Dark } from 'quasar'
//              localStorage.setItem('poyu-theme', t)
// 3. 單例：模組層級 ref，所有元件共用同一份狀態
```

- 新增 boot 檔 `src/boot/theme.js`（加入 `quasar.config.js` 的 `boot` 陣列），在 app 掛載前套用主題，避免閃白（FOUC）。
- `src/index.template.html` 的 `<head>` 加一段 inline script：讀 localStorage 先設 `data-theme`（預設 dark），進一步防閃爍。
- `Header.vue` 現有的 `isDark` ref + `watch` 改用 `useTheme()`。
- 各頁面中使用 `$q.dark.isActive` 的地方保持可用（因為有同步 Quasar Dark）；TechArchitecture 的 Mermaid 重繪邏輯改為**不依賴主題**（見 4.3）。

---

## 3. 共用元件

全部放在 `src/components/ui/`，使用 `<script setup>`，樣式 `scoped` 並只用 token。

### 3.1 導覽列 `src/layouts/Header.vue`（重寫樣式與結構，保留選單資料來源 `stores/params.js`）

- `position: sticky; top: 0; z-index: 50; background: var(--bg-glass); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border-subtle);`
- 移除現有依捲動計算的大量 CSS 變數動畫（`headerStyle` 計算的 25 個變數），改為只在捲動 > 8px 時加 `.is-scrolled`（可加深背景透明度）。
- **Desktop（≥768px）**
  - 左：8px 圓角方形品牌標誌 `PC` + `Poyu Chen` / 副標 `陳柏妤`（沿用 `header.brand_name_*` i18n）。
  - 中：選單（沿用 store 的 6 項：首頁、關於、服務、架構案例、AI 工作流、Blog）。啟用項以翠綠文字 + 底部 1px 翠綠線表示。
  - 右：語言切換（保留）＋ 主題切換膠囊（日/月 icon：`light_mode` / `dark_mode`）＋ 狀態徽章 `● {{ $t('header.status') }}`（翠綠發光點，`animation: pulse 2s infinite`）。
  - 另加一個「聯絡」CTA 文字按鈕 → `/work#contact`（不是新路由）。
- **Mobile（<768px）**
  - 左：漢堡選單 + `陳柏妤 Poyu Chen` 精簡標題。
  - 右：主題切換（必須保留）。語言切換與狀態徽章移入抽屜（drawer）內。
- 狀態徽章文字（新增 i18n key `header.status`）：
  - zh-tw：`開放技術顧問合作`；en-us：`Open to Advisory`
  - （因作者目前在職，**不使用** "Available for Advisory" 字樣以免誤解為待業。）

### 3.2 `StatsMatrix.vue`

- Props：`items: Array<{ value: number, suffix?: string, label: string /* i18n key */ }>`、`animated?: boolean = true`（沿用 `components/CounterAnimation.vue`）。
- 版面：容器 1px 邊框，內部用 `gap: 1px; background: var(--border-subtle)` 形成分割線。Desktop 4 欄；**<768px 強制 `grid-template-columns: repeat(2, 1fr)`**。
- 數字：`--font-mono`、700、`clamp(28px, 5vw, 48px)`；suffix 用 `--brand-emerald`。標籤：`--text-secondary`，13–14px。

### 3.3 `BentoGrid.vue`

- Props：`items: Array<{ icon: string, title: string, description: string, meta?: string[] }>`（字串已是翻譯後文字或 i18n key 二擇一，統一由父層 `$t()` 後傳入）、`columns?: number = 3`。
- 1px 十字分割（同上 gap 技法）。每格左上：翠綠線條 icon（Material Symbols outlined 或 `q-icon` 加 `color: var(--brand-emerald)`），等寬編號 `01 /`、`02 /`…（`--font-mono`、`--text-tertiary`）。
- Hover：背景變 `--bg-surface-elevated`，不放大、不加陰影。
- <768px 單欄。

### 3.4 `VerticalStepper.vue`

- Props：`steps: Array<{ title: string, description: string, meta?: string }>`。
- 左側 2px 垂直線，`background: var(--gradient-prosperity)`（翠綠到金色從上到下）。節點：16px 圓環，`border: 2px solid`，顏色依序在 emerald→gold 間內插（第一個 emerald、最後一個 gold，中間用 `color-mix(in srgb, ...)`）；外加 `box-shadow: 0 0 0 4px var(--brand-emerald-soft)` 發光。
- 右側直接排標題 + 說明，**不加卡片框**。編號用 `--font-mono`。

### 3.5 `TechStackMatrix.vue`

- Props：`groups: Array<{ title: string, items: Array<{ name: string, tier: 'core' | 'production', note?: string }> }>`。
- **取代 Profile 的 `q-linear-progress` 進度條**（刪除進度條與「X 年經驗」長條呈現）。
- 標籤 pill（`--radius-pill`、`--font-mono`、13px）：
  - core：`background: var(--brand-emerald-soft); border: 1px solid var(--border-accent); color: var(--brand-emerald)`
  - production：`background: var(--brand-gold-soft); border: 1px solid var(--border-gold); color: var(--brand-gold)`
- 群組上方顯示圖例（Core / Production，新增 i18n key `techMatrix.core`、`techMatrix.production`）。
- 分組規則與 tier 對應：沿用現有 `skillCategories` 的分類與 `skillLevelsAndYears`：**level ≥ 85 → core，其餘 → production**。若現有分類與規格的四組（系統架構與雲端 / 後端與資料 / 前端與行動 / IoT 與 AI 工作流）不同，以**現有分類**為準，不重寫內容。
- `note`（例如「8 年」）可作為 tooltip（`title` 屬性），不顯示長條。

### 3.6 `BrowserFrame.vue`

- Slot 包裝任意封面。頂部 32px 工具列：三個 8px 圓點（`#FF5F57 / #FEBC2E / #28C840`，淺色模式可改灰點 `--text-tertiary`）+ 選填網址文字（`--font-mono`、12px、`--text-tertiary`）。
- 外框 8px 圓角、1px `--border-subtle`、`overflow: hidden`。
- 沒有圖片的作品：slot 內用 `--gradient-prosperity` 低透明度底 + 置中 icon，維持一致比例 `aspect-ratio: 16 / 10`。

### 3.7 `NodePipeline.vue`

- Props：`nodes: Array<{ title, summary }>`。
- Desktop：4 欄橫排，節點間以 1px 線 + `→` 箭頭（CSS 偽元素或 inline SVG）連接；節點卡左上 mono 編號 `01`。
- <768px：垂直單欄，連線改垂直。
- 節點外框 `--border-accent`，hover 時 `box-shadow: 0 0 24px var(--brand-emerald-soft)`。

### 3.8 共用工具 class（寫在 `app.scss`）

- `.section`：`padding-block: 96px`（<768px：64px）
- `.section-eyebrow`：mono、12px、uppercase、`letter-spacing: .12em`、`--brand-emerald`
- `.section-title`：display、`clamp(28px, 4vw, 44px)`、700、-0.02em
- `.section-subtitle`：`--text-secondary`、16–18px、`max-width: 640px`
- `.btn-primary`：`background: var(--gradient-prosperity); color: #0C0E0D; border-radius: 8px; height: 48px; padding: 0 24px; font-weight: 600`
- `.btn-ghost`：透明底 + 1px `--border-subtle`，hover 邊框變 `--border-accent`
- `.pill`：膠囊徽章基礎樣式

---

## 4. 各頁面要求

### 4.1 首頁 `src/pages/Home.vue`

- **Hero**
  - 背景疊 `var(--glow-hero)`。
  - 標題：模板改為兩個 span 區塊，不再依賴自然斷行：
    ```html
    <h1 class="hero-title">
      <span class="hero-title__zh">陳柏妤</span>
      <span class="hero-title__en">Poyu Chen</span>
    </h1>
    ```
    文字來源：新增 i18n `hero.titleZh`（`陳柏妤`）、`hero.titleEn`（`Poyu Chen`），兩語系皆同值；保留原 `hero.title` key 給 SEO/其他用途。
    - Desktop：同一行或主副兩行，`white-space: nowrap`。
    - **<768px：兩個 span 都 `display: block; white-space: nowrap`**，保證只有兩行，且「妤」不會單獨落到第三行。
  - 副標：沿用 `hero.subtitle`、`hero.description`、`hero.note`、eyebrow。
  - **人像**（`src/assets/poyu.jpg`）
    - Desktop：右側，`mask-image: radial-gradient(...)` 柔邊融入光暈；右下疊一張毛玻璃數據卡（`backdrop-filter: blur(12px); background: var(--bg-glass); border: 1px solid var(--border-subtle)`），內容 `13+ Yrs Exp / 40+ Team Scale`（mono）。
    - <768px：88×88 圓形頭像，置於標題右側（標題區用 `grid-template-columns: 1fr 88px`）；下方接 2×2 `StatsMatrix`，再接**全寬**主按鈕（`.btn-primary`，文案沿用既有 CTA i18n）。
  - 現有 `heroSignals`（13+/40+/100+）改用 `StatsMatrix`，並補第 4 項 `20+` 技術領域（`stats.technologies`，已存在於 Profile）。
- 其餘區塊（editorial、domains、services、pathways…）：卡片改用 `BentoGrid` 或 8px 邊框卡，套用 `.section*` class。流程類（pathways 若為步驟）改 `VerticalStepper`。
- 頁尾 ContactForm 區塊保留，表單外觀套用新 token（見 4.6）。

### 4.2 關於 `src/pages/profile/Profile.vue` 與 服務 `src/pages/work/Services.vue`

不合併頁面，元件分配如下：

| 頁面 | 區塊 | 改用 |
|---|---|---|
| Profile | `profile-stats-section` | `StatsMatrix`（13+/100+/40+/20+） |
| Profile | `profile-values-section`、`projects-section` | `BentoGrid` |
| Profile | `skills-section`（進度條） | `TechStackMatrix` |
| Profile | `experience-section`（`q-timeline`） | `VerticalStepper`（工作經歷，見第 5 節更新） |
| Services | hero | 新排版 + glow |
| Services | 服務項目（系統架構與諮詢 / 關鍵開發與落地 / 團隊管理與培訓） | 3 欄 `BentoGrid`（<768px 單欄） |
| Services | `process-section`（01–04） | `VerticalStepper` |
| Services | `#contact` | 顧問預約卡（見 4.4）+ ContactForm |

刪除 Profile.vue 中已註解掉的舊 timeline 區塊與其 `timelines` 常數（死碼）。

### 4.3 架構案例 `src/pages/TechArchitecture.vue`

- 頂部 **Filter Pills**：`全部 / 車聯網・IoT / Identity & SSO / 電商與零售 / 物流與高併發`（新增 i18n `techarch.filters.*`）。為每個案例加 `domain` 欄位；點選後篩選 `cases-section` 的案例卡。若某分類沒有對應案例，該 pill 仍顯示但呈現空狀態文字（`techarch.filters.empty`）。
- **架構圖**：保留 Mermaid（不手刻 SVG）。改 `mermaid.initialize` 為**固定深色主題**、不隨網站主題重繪：
  - `theme: 'base'`，`themeVariables`：`background: '#0F1412'`、`primaryColor: '#131715'`、`primaryBorderColor: '#10B981'`、`primaryTextColor: '#F4F5F4'`、`lineColor: '#D4AF37'`、`secondaryColor: '#1A201D'`、`tertiaryColor: '#1A201D'`、`fontFamily: 'JetBrains Mono, monospace'`、`clusterBkg: '#131715'`、`clusterBorder: 'rgba(16,185,129,0.35)'`。
  - 容器：`background: var(--diagram-bg)`（兩主題相同）、8px 圓角、1px `rgba(16,185,129,.25)` 邊框、內距 24px。
  - 移除「深淺切換時重新 render」的 watch，主題切換時不再重畫。
  - <768px：容器 `overflow-x: auto`，SVG `min-width: 720px`；另加「全螢幕檢視」按鈕，用 `q-dialog maximized` 顯示同一張 SVG。
- 其餘 positioning / capability 卡片改用 `BentoGrid`。

### 4.4 AI 工作流 `src/pages/ai-workflow/AiWorkflow.vue`

- `workflow-section`（`workflowSteps`）改 `NodePipeline`（4 步：SDD 規格導向開發 → 多 Agent 協作編排 → 自動化驗證與 CI/CD → 交付與持續演進，文字沿用 i18n；步驟數依現有資料，不足 4 或多於 4 皆照實際資料呈現）。
- `portfolio-section`：每張 `project-card` 的封面包進 `BrowserFrame`，網址列顯示作品網域。
- story / practice / principles 卡片改 `BentoGrid` 或 8px 邊框卡。
- **顧問預約卡 `AdvisoryBookingCard.vue`**（放在 `components/ui/`，用於本頁底部與 Services `#contact`）：
  - 左右雙欄（<768px 上下堆疊），1px 邊框 8px 圓角。
  - 左：可多選的諮詢範圍 pill（`系統架構診斷 / AI 工作流落地 / 團隊技術管理 / 高併發系統重構`，新增 i18n `advisory.scopes.*`），選中態用 core 樣式。
  - 右：預約說明文字（新增 `advisory.title`、`advisory.description`）+ `.btn-primary` CTA。
  - CTA 行為：捲動到同頁 ContactForm，並把已選範圍以「諮詢範圍：A、B」預填到表單訊息欄（ContactForm 需新增 `prefill` prop 或 `defineExpose` 方法）。本頁若無 ContactForm，CTA 導向 `/work#contact` 並帶 query `?scope=...`。

### 4.5 錯誤頁 `Error404.vue`

套用新 token 即可（置中、mono 大字 `404`、ghost 按鈕回首頁）。

### 4.6 表單 `components/ContactForm.vue`

- 輸入框：`--bg-surface` 底、1px `--border-subtle`、8px 圓角；focus 邊框 `--brand-emerald` + `0 0 0 3px var(--brand-emerald-soft)`。
- 送出按鈕 `.btn-primary`。Formspree ID 與欄位不變。

### 4.7 頁尾 `MainLayout.vue`

1px 上邊框、`--text-tertiary`、mono 12px，內容沿用 `$t('footer')`。

---

## 5. 內容更新：工作經歷

> 背景：作者已於 **2026/03** 結束維宜科技職務（資料已是 `2022/8 - 2026/3`），並於 **2026/08** 起擔任**奇雲國際研發經理**。

### 5.1 需修改的檔案（兩處都要改，`index.js` 的 `experience` 會覆蓋 `home.js` 的同名 key，但兩份要保持一致）

- `src/i18n/zh-tw/index.js` → `experience.timeline`
- `src/i18n/zh-tw/home.js` → `experience.timeline`
- `src/i18n/en-us/index.js` → `experience.timeline`
- `src/i18n/en-us/home.js` → `experience.timeline`

### 5.2 新增一筆，放在陣列**第一位**（index 0），其餘往後推

內容已由作者確認，請**逐字**使用。

zh-tw：
```js
{
  year: '2026/8 - 至今',
  title: '研發經理（R&D Manager）',
  company: '奇雲國際股份有限公司',
  description: '負責公司 IoT、AI 與企業應用產品之研發管理、技術架構規劃及產品發展，統籌研發資源、專案交付與技術決策，推動工程標準化、自動化及產品化，兼顧系統品質、資訊安全、營運穩定性與長期維護成本。',
  achievements: [
    '研發管理與專案交付：統籌跨產品研發團隊、資源配置、需求優先順序及專案時程，建立工項追蹤與交付驗收機制，提升研發管理透明度。',
    '產品架構與技術決策：主導 IoT、AI、Edge Computing 與雲端平台之架構設計、既有系統現代化及共用模組規劃，提升產品擴充性與可維護性。',
    '研發流程與工程治理：推動 CI/CD、DevSecOps、MLOps、AI 輔助開發及工程規範建置，建立標準化開發、測試、部署與品質控管流程。',
    '技術營運與跨部門協作：負責雲端基礎設施、資訊安全、正式環境穩定性及重大技術問題處理，協同業務與專案團隊進行需求評估、技術可行性分析及成本規劃。'
  ]
}
```

en-us：
```js
{
  year: 'Aug 2026 - Present',
  title: 'R&D Manager',
  company: 'Keywin',
  description: 'Lead R&D management, technical architecture planning, and product development for the company\'s IoT, AI, and enterprise application products. Oversee R&D resources, project delivery, and technical decisions, driving engineering standardization, automation, and productization while balancing system quality, information security, operational stability, and long-term maintenance cost.',
  achievements: [
    'R&D Management & Project Delivery: Coordinate cross-product R&D teams, resource allocation, requirement priorities, and project schedules; established work-item tracking and delivery acceptance mechanisms to improve R&D management transparency.',
    'Product Architecture & Technical Decisions: Lead architecture design for IoT, AI, Edge Computing, and cloud platforms, legacy system modernization, and shared-module planning to improve product scalability and maintainability.',
    'R&D Process & Engineering Governance: Drive CI/CD, DevSecOps, MLOps, AI-assisted development, and engineering standards, establishing standardized development, testing, deployment, and quality-control processes.',
    'Technical Operations & Cross-team Collaboration: Own cloud infrastructure, information security, production stability, and critical technical incidents; partner with business and project teams on requirement assessment, technical feasibility analysis, and cost planning.'
  ]
}
```

呈現提示：每條 achievement 的「冒號前」是小標。在 `VerticalStepper` / 經歷區塊渲染時，可用 `split(/[：:]/, 2)` 把小標加粗（找不到冒號就整句照常顯示），i18n 字串本身不要拆開。

### 5.3 連帶修改

- `src/pages/profile/Profile.vue` 的 `experience` 常數目前寫死 index 0–3、每筆 3 條 achievements：改為**由 `tm('experience.timeline')` 動態產生**（筆數與 achievements 條數依資料），避免日後再漏。（index 0 維宜科技的第 4 條 achievement 目前也沒顯示，改動態後會一併修正。）
- 年資描述「13 年」維持（2013/4 起算至 2026 仍為 13 年），不改。
- 全站搜尋是否有「現任維宜」「目前任職於維宜」之類描述（`grep -rn "維宜\|Weyi" src`），若有需改為過去式或改為奇雲國際。
- `src/router/routes.js` 與 `index.template.html` 的 meta description 不提公司名，維持不動。

---

## 6. 驗收標準（Definition of Done）

1. `npm run build` 成功、`npm run lint` 無新增錯誤。
2. 在 **375 / 390 / 768 / 1440px** 四種寬度、深淺兩主題下（共 8 組）逐頁檢查：
   - 無水平溢位（`document.documentElement.scrollWidth <= window.innerWidth`，架構圖容器內的橫向捲動除外）。
   - 首頁 <768px 標題剛好兩行（陳柏妤 / Poyu Chen）。
   - 首頁 <768px 首屏可見 2×2 數據矩陣。
   - 文字對比：本文對背景 ≥ 4.5:1（以 token 值驗證；`--text-tertiary` 僅用於輔助文字 ≥ 12px）。
3. 重新整理後主題維持；首次造訪為深色；切換時無閃爍。
4. 中英文切換後所有新 UI 文字皆有翻譯，無顯示 raw key。
5. 架構圖在淺色模式下仍為深色底，主題切換不重畫。
6. Profile 頁已無任何 `q-linear-progress`。
7. 工作經歷第一筆為「2026/8 - 至今 研發經理（R&D Manager）｜奇雲國際股份有限公司」，且所有 achievements 完整顯示。

---

## 7. 實作時與規格的差異（已確認採用）

- **NodePipeline**：節點超過 4 個時改為 3 欄（例如 AI 工作流頁有 5 個步驟，排成 3+2），換行處不畫箭頭；手機維持單欄垂直連線。節點可帶 `meta`（工具、產出）。
- **`.btn-primary` 文字色**使用 `var(--on-brand)`（深色模式為深字、淺色模式為白字），不使用固定 `#0C0E0D`，以確保漸層底的對比。
- **淺色模式色值**為達 4.5:1 對比：漸層終點 `#8C6B2A`、文字用金色 `#7F5F22`、`--text-tertiary` 深色 `#8A938E` / 淺色 `#5C6862`。
- **作品狀態徽章**使用既有 i18n key `aiWorkflowPage.status.*`。
- **顧問預約卡**：同頁有 `#contact-form` 時以 `poyu:prefill-contact` 事件預填；否則導向 `/work?scope=...#contact-form`，預約卡會依 query 還原已選範圍。
